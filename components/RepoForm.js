"use client";

import { useState } from "react";
import { parseRepoUrl } from "@/lib/github";

export default function RepoForm() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [validRepo, setValidRepo] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const parsed = parseRepoUrl(url);

    if (!parsed) {
      setValidRepo(null);
      setError(
        "Please enter a valid GitHub repository URL, for example https://github.com/owner/repository"
      );
      return;
    }

    setError("");
    setValidRepo(parsed);
  }

  function handleChange(event) {
    setUrl(event.target.value);
    if (error) setError("");
    if (validRepo) setValidRepo(null);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label
          htmlFor="repo-url"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          GitHub repository URL
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            id="repo-url"
            name="repo-url"
            type="text"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://github.com/owner/repository"
            value={url}
            onChange={handleChange}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? "repo-url-error" : undefined}
            className={`w-full flex-1 rounded-lg border bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 ${
              error
                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
            }`}
          />

          <button
            type="submit"
            className="rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            Analyze Repository
          </button>
        </div>

        {error && (
          <p
            id="repo-url-error"
            role="alert"
            className="mt-2 text-sm text-red-600"
          >
            {error}
          </p>
        )}
      </div>

      {validRepo && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          Looks good! Ready to analyze{" "}
          <span className="font-semibold">
            {validRepo.owner}/{validRepo.repo}
          </span>
          . Connecting to the GitHub API comes next.
        </p>
      )}
    </form>
  );
}
