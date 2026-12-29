# OpenStart

OpenStart is a beginner-friendly open source contribution guide built as a web application. Enter the URL of a public GitHub repository, and OpenStart checks for the files and issues that matter most when making a first contribution: the README, contribution guidelines, license, and open issues labelled **good first issue**. It also provides a simple interactive checklist to guide beginners through their first contribution.

## Overview

Starting with open source can be confusing. A repository may contain many files and hundreds of issues, and it is not always obvious where to begin. OpenStart reduces that friction by analyzing a public GitHub repository and presenting the results in one clean dashboard.

Given a GitHub repository URL, OpenStart:

- Validates the URL.
- Fetches basic repository information.
- Checks whether `README.md`, `CONTRIBUTING.md`, and a license file exist.
- Lists open issues labelled `good first issue`.
- Provides an interactive 8-step contribution checklist.

The application uses the public GitHub REST API without requiring users to sign in or provide a GitHub token.

## Problem Statement

Beginners often want to contribute to open source but do not know how to start. Common difficulties include:

- Finding the repository README and understanding the project.
- Locating contribution guidelines (`CONTRIBUTING.md`) and a license.
- Discovering issues that are suitable for first-time contributors.
- Understanding the overall workflow: forking, cloning, creating a branch, making changes, and opening a pull request.

OpenStart brings these first steps together in one place so that beginners can focus on learning and contributing.

## Features

### 1. GitHub Repository URL Validation

- Accepts public GitHub repository URLs in the format `github.com/owner/repository`.
- Supports URLs with or without `https://`, `www.`, a trailing slash, or a `.git` suffix.
- Rejects non-GitHub URLs, missing repository names, extra path segments, and malformed input.
- Validation runs in the browser for instant feedback and again on the server for safety.
- Displays a clear error message when the URL is invalid.

### 2. Repository Information and File Detection

- Fetches and displays the repository's full name, description, star count, and GitHub link.
- Checks whether the following files exist in the repository root:
  - `README.md`
  - `CONTRIBUTING.md`
  - A license file (detected through GitHub's license endpoint, with a fallback to common license filenames in the repository root)
- Shows a clear **Found** or **Not found** status for each file.
- Provides a direct link to view each file on GitHub when it is available.
- Handles missing files gracefully without treating them as errors.

### 3. Good First Issue Discovery

- Fetches open issues from the analyzed repository that are labelled `good first issue`.
- Removes pull requests from the results (GitHub's issues API includes pull requests).
- Displays up to 30 of the most recently created matching issues.
- For each issue, shows:
  - Issue number and title
  - A short, readable plain-text preview of the description
  - Available labels with their GitHub colors
  - A link to open the issue on GitHub
- Shows a friendly message when no matching issues are available.

### 4. Interactive 8-Step Contribution Checklist

OpenStart includes a checklist that walks beginners through a typical first contribution:

1. Read the repository README.
2. Read the contribution guidelines, if available.
3. Explore the good first issues.
4. Choose an issue to work on.
5. Fork the repository.
6. Clone your fork and create a new branch.
7. Make your changes and test them.
8. Submit a pull request.

Users can tick and untick items, see progress such as **3 of 8 completed**, and watch a progress bar update. If `CONTRIBUTING.md` is missing, OpenStart clearly tells users that they can still continue.

## Technology Stack

| Technology | Usage |
| --- | --- |
| **Next.js 16** (App Router) | Application framework, pages, and server-side API route |
| **React 19** | User interface and interactive components |
| **JavaScript** | All application code |
| **Tailwind CSS v4** | Styling and responsive layout |
| **GitHub REST API** | Repository information, file checks, and issue data |
| **Built-in `fetch`** | HTTP requests on the server (no extra HTTP library) |

No additional runtime dependencies are used beyond Next.js and React.

## Getting Started

### Prerequisites

- **Node.js 20.9 or newer** (Next.js 16 requirement)
- **npm** (included with Node.js)
- **Git**
- An internet connection to reach the GitHub API

### Clone the repository

```bash
git clone https://github.com/ananyasbhat09/sosc-challenge-2.git
cd sosc-challenge-2
```

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Open the application

Visit [http://localhost:3000](http://localhost:3000) in your browser.

Enter a public GitHub repository URL (for example, `https://github.com/vercel/next.js`) and click **Analyze Repository**.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Check the code with ESLint |

## How It Works

### User flow

1. The user enters a public GitHub repository URL in the form.
2. `parseRepoUrl()` in `lib/github.js` validates the input in the browser.
   - If invalid, an error message is shown and no request is made.
   - If valid, the form shows a loading state and requests `/api/analyze?url=<encoded URL>`.
3. The Next.js API route validates the URL again and calls the GitHub REST API on the server.
4. The route returns repository information, file check results, and good first issues as JSON.
5. The dashboard displays the results, and the interactive checklist is available for the user.

### API route and GitHub REST API

All GitHub requests are made server-side from `app/api/analyze/route.js` using the built-in `fetch` API. No GitHub token or authentication is required.

The route makes these requests:

1. **Repository information**
   - `GET /repos/{owner}/{repo}`
   - Returns the repository's name, description, star count, and link.

2. **Root file listing**
   - `GET /repos/{owner}/{repo}/contents`
   - Used to check for `README.md` and `CONTRIBUTING.md` (matching is case-insensitive).

3. **License information**
   - `GET /repos/{owner}/{repo}/license`
   - Detects standard license files such as `LICENSE`, `LICENSE.md`, or `COPYING`.
   - If this endpoint returns `404`, the route falls back to the root file listing and checks case-insensitively for `LICENSE`, `LICENSE.md`, `LICENSE.txt`, `COPYING`, or `COPYING.md`. If a matching file exists, the license is reported as found with a link to the file; otherwise it is reported as not found.

4. **Good first issues**
   - `GET /repos/{owner}/{repo}/issues?state=open&labels=good first issue&per_page=30&sort=created&direction=desc`
   - Pull requests are filtered out before the results are returned.

The repository information request runs first. Once it succeeds, the root file listing, license check, and issues request run in parallel. Each GitHub request has a 10-second timeout so a slow response cannot leave the analysis loading indefinitely.

### Example API request

```text
GET /api/analyze?url=https://github.com/vercel/next.js
```

### Error handling

The API route returns clear JSON errors with appropriate HTTP status codes:

| Situation | Status | Behavior |
| --- | --- | --- |
| Invalid repository URL | `400` | Error message returned |
| Repository not found or private | `404` | Friendly error message |
| GitHub rate limit reached | `429` | Tells the user to wait and try again |
| GitHub request timed out (10 seconds) | `504` | Tells the user GitHub took too long to respond and to try again |
| Other GitHub or network failure | `502` | Generic "could not reach GitHub" message |

Missing `README.md`, `CONTRIBUTING.md`, or license files are not treated as errors; they are reported as `found: false`. If issues are unavailable for a repository, the issues list is simply empty.

## Project Structure

```text
sosc-challenge-2/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.js      # Server-side API route that calls the GitHub REST API
│   ├── globals.css           # Tailwind CSS entry point
│   ├── layout.js             # Root layout and page metadata
│   └── page.js               # Homepage with the project heading and input card
├── components/
│   ├── Checklist.js          # Interactive 8-step contribution checklist
│   ├── Dashboard.js          # Displays repo info, file checks, issues, and checklist
│   └── RepoForm.js           # URL input form, validation, loading, and error state
├── lib/
│   └── github.js             # Shared parseRepoUrl() validation helper
├── eslint.config.mjs         # ESLint configuration
├── jsconfig.json             # Path alias configuration (@/*)
├── next.config.mjs           # Next.js configuration
├── package.json              # Scripts and dependencies
├── package-lock.json         # Locked dependency versions
└── README.md                 # Project documentation
```

### Key files

- **`app/api/analyze/route.js`** — Server-side GET handler. Validates the URL, calls the GitHub REST API, checks repository files, filters good first issues, and maps errors to HTTP status codes.
- **`components/RepoForm.js`** — Client component that manages the URL input, calls `/api/analyze`, and handles loading and error states.
- **`components/Dashboard.js`** — Displays repository details, file checks, good first issues, and renders the checklist.
- **`components/Checklist.js`** — Client component that manages checklist state, progress text, and progress bar.
- **`lib/github.js`** — Exports `parseRepoUrl()`, used by both the form and the API route.

## Limitations

- **Unauthenticated GitHub API rate limit:** OpenStart uses the public GitHub API without a token. GitHub allows 60 unauthenticated requests per hour per IP address. Each analysis makes 4 requests, so users can perform roughly 15 analyses per hour before hitting the rate limit. A clear error message is shown when this happens.
- **Maximum 30 good first issues displayed:** The issues endpoint requests the 30 most recently created open issues labelled `good first issue`. Older matching issues are not shown, and only the standard `good first issue` label is checked.
- **Root-level README and CONTRIBUTING file detection:** `README.md` and `CONTRIBUTING.md` are checked only in the repository root, ignoring case. Files such as `README`, `README.rst`, `.github/CONTRIBUTING.md`, or `docs/CONTRIBUTING.md` are not detected. License detection uses GitHub's license endpoint and falls back to common license filenames in the root (`LICENSE`, `LICENSE.md`, `LICENSE.txt`, `COPYING`, `COPYING.md`).
- **Checklist progress is not persisted:** Checklist progress is stored only in React state. It resets when the user analyzes another repository or refreshes the page.

## Future Improvements

The following are **ideas only** and are **not implemented** in the current version:

- Add server-side caching or optional GitHub token support to reduce rate-limit issues.
- Support pagination or filtering for good first issues.
- Detect contribution guidelines in locations such as `.github/` or `docs/`.
- Support additional README formats (`README`, `README.rst`, etc.).
- Persist checklist progress in the browser using `localStorage`.
- Add automated tests for URL validation and preview generation.
- Improve accessibility with live-region announcements and higher-contrast completed checklist text.
