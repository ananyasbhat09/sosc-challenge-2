import { parseRepoUrl } from "@/lib/github";

const GITHUB_API = "https://api.github.com";

// Headers recommended by the GitHub REST API documentation.
// No token is used, so requests count against GitHub's public rate limit.
const GITHUB_HEADERS = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "OpenStart",
};

function errorResponse(status, message) {
  return Response.json({ error: message }, { status });
}

/**
 * Calls the GitHub API and returns the Response when successful.
 * Otherwise throws an Error with a `code` so the route can send
 * the right message back to the browser:
 *   - "NOT_FOUND"   -> 404
 *   - "UNAVAILABLE" -> 410 (for example, issues disabled on a repository)
 *   - "RATE_LIMIT"  -> 403 or 429
 *   - "UPSTREAM"    -> any other failure (network, 5xx, etc.)
 */
async function githubFetch(url) {
  let response;

  try {
    response = await fetch(url, { headers: GITHUB_HEADERS, cache: "no-store" });
  } catch {
    const error = new Error("Could not reach GitHub.");
    error.code = "UPSTREAM";
    throw error;
  }

  if (response.ok) return response;

  const error = new Error(`GitHub responded with status ${response.status}`);

  if (response.status === 404) {
    error.code = "NOT_FOUND";
  } else if (response.status === 410) {
    error.code = "UNAVAILABLE";
  } else if (response.status === 403 || response.status === 429) {
    error.code = "RATE_LIMIT";
  } else {
    error.code = "UPSTREAM";
  }

  throw error;
}

/**
 * Fetches the list of files and folders in the repository root.
 * Fetching the root once is simpler and faster than checking each file
 * separately, and lets us match filenames regardless of upper/lower case
 * (for example README.md vs readme.md).
 */
async function getRootEntries(owner, repo) {
  try {
    const response = await githubFetch(
      `${GITHUB_API}/repos/${owner}/${repo}/contents`
    );
    const data = await response.json();

    if (!Array.isArray(data)) {
      const error = new Error("Unexpected response from GitHub.");
      error.code = "UPSTREAM";
      throw error;
    }

    return data;
  } catch (error) {
    // A 404 here would be unusual after the repo-info call succeeded,
    // but treat it the same as a missing file list.
    if (error.code === "NOT_FOUND") return [];
    throw error;
  }
}

/**
 * Finds a file in the root entries by name, ignoring case.
 * Returns { found, url } in the same shape as checkLicense().
 */
function findFile(entries, fileName) {
  const target = fileName.toLowerCase();
  const match = entries.find(
    (entry) =>
      entry.type === "file" && entry.name.toLowerCase() === target
  );

  return {
    found: Boolean(match),
    url: match?.html_url ?? null,
  };
}

/**
 * Checks for a license file using GitHub's dedicated license endpoint.
 * This finds LICENSE, LICENSE.md, COPYING, and other standard names.
 * A 404 means no license was found; rate limits and other errors are thrown.
 */
async function checkLicense(owner, repo) {
  try {
    const response = await githubFetch(
      `${GITHUB_API}/repos/${owner}/${repo}/license`
    );
    const data = await response.json();
    return { found: true, url: data.html_url ?? null };
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return { found: false, url: null };
    }
    throw error;
  }
}

/**
 * Turns a Markdown issue body into a short, readable plain-text preview.
 * Removes template comments and common Markdown symbols, then truncates.
 */
function createPreview(body) {
  if (typeof body !== "string" || body.trim() === "") {
    return "No description provided.";
  }

  const text = body
    .replace(/<!--[\s\S]*?-->/g, " ") // HTML comments from issue templates
    .replace(/```[\s\S]*?```/g, " ") // fenced code blocks
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images -> alt text
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links -> link text
    .replace(/\[[ xX]\]\s*/g, "") // task-list checkboxes
    .replace(/`([^`]*)`/g, "$1") // inline code
    .replace(/<[^>]+>/g, " ") // remaining HTML tags
    .replace(/^\s*[-*_]{3,}\s*$/gm, " ") // horizontal rules
    .replace(/^#{1,6}\s+/gm, "") // heading hashes
    .replace(/^>\s?/gm, "") // blockquote markers
    .replace(/^\s*[-*+]\s+/gm, "") // list bullets
    .replace(/[*~]/g, "") // emphasis and strikethrough markers
    .replace(/\s+/g, " ")
    .trim();

  if (text === "") return "No description provided.";

  return text.length > 140 ? `${text.slice(0, 140).trimEnd()}…` : text;
}

/**
 * Fetches open issues labelled "good first issue" from a repository.
 * Pull requests are removed because GitHub includes them in this endpoint.
 * Repositories with issues disabled (404/410) simply return an empty list.
 * Rate limits and other failures are thrown so the route can report them.
 */
async function getGoodFirstIssues(owner, repo) {
  const params = new URLSearchParams({
    state: "open",
    labels: "good first issue",
    per_page: "30",
    sort: "created",
    direction: "desc",
  });

  let response;

  try {
    response = await githubFetch(
      `${GITHUB_API}/repos/${owner}/${repo}/issues?${params.toString()}`
    );
  } catch (error) {
    // The repository was already confirmed to exist before this helper runs,
    // so a 404/410 here means issues are unavailable, not a missing repo.
    if (error.code === "NOT_FOUND" || error.code === "UNAVAILABLE") {
      return [];
    }
    throw error;
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    const error = new Error("Unexpected issues response from GitHub.");
    error.code = "UPSTREAM";
    throw error;
  }

  return data
    .filter((issue) => !issue.pull_request)
    .map((issue) => ({
      number: issue.number,
      title: issue.title,
      url: issue.html_url,
      preview: createPreview(issue.body),
      labels: (issue.labels ?? []).map((label) =>
        typeof label === "string"
          ? { name: label, color: null }
          : { name: label.name, color: label.color ?? null }
      ),
    }));
}

export async function GET(request) {
  // Example: /api/analyze?url=https://github.com/owner/repo
  const { searchParams } = new URL(request.url);
  const input = searchParams.get("url") ?? "";

  const parsed = parseRepoUrl(input);
  if (!parsed) {
    return errorResponse(400, "Please enter a valid GitHub repository URL.");
  }

  const { owner, repo } = parsed;

  try {
    // 1. Repository information. A 404 here means the repo does not exist or is private.
    const repoResponse = await githubFetch(
      `${GITHUB_API}/repos/${owner}/${repo}`
    );
    const repoData = await repoResponse.json();

    // 2. Fetch the root file list, license info, and issues in parallel.
    const [entries, license, issues] = await Promise.all([
      getRootEntries(owner, repo),
      checkLicense(owner, repo),
      getGoodFirstIssues(owner, repo),
    ]);

    const readme = findFile(entries, "README.md");
    const contributing = findFile(entries, "CONTRIBUTING.md");

    return Response.json({
      repository: {
        fullName: repoData.full_name,
        description: repoData.description,
        htmlUrl: repoData.html_url,
        stars: repoData.stargazers_count,
      },
      files: [
        { name: "README.md", ...readme },
        { name: "CONTRIBUTING.md", ...contributing },
        { name: "LICENSE", ...license },
      ],
      issues,
    });
  } catch (error) {
    if (error.code === "NOT_FOUND") {
      return errorResponse(
        404,
        "Repository not found. Make sure it is public and the URL is correct."
      );
    }

    if (error.code === "RATE_LIMIT") {
      return errorResponse(
        429,
        "GitHub's rate limit was reached. Please wait a few minutes and try again."
      );
    }

    return errorResponse(
      502,
      "Could not reach GitHub right now. Please try again."
    );
  }
}
