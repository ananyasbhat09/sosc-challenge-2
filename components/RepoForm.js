"use client";

import { useState } from "react";
import Dashboard from "@/components/Dashboard";
import { parseRepoUrl } from "@/lib/github";

const INVALID_URL_MESSAGE =
  "Please enter a valid GitHub repository URL, for example https://github.com/owner/repository";

export default function RepoForm() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (isLoading) return;

    // Validate on the client first so obviously wrong input never hits the API.
    const parsed = parseRepoUrl(url);

    if (!parsed) {
      setResult(null);
      setError(INVALID_URL_MESSAGE);
      return;
    }

    setError("");
    setResult(null);
    setIsLoading(true);

    try {
      // Ask our own server route, which talks to GitHub for us.
      const response = await fetch(
        `/api/analyze?url=${encodeURIComponent(url)}`
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong while analyzing the repository.");
        return;
      }

      setResult(data);
    } catch {
      setError(
        "Could not connect to the server. Please check your internet connection and try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleChange(event) {
    setUrl(event.target.value);
    if (error) setError("");
    if (result) setResult(null);
  }

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate aria-busy={isLoading}>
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
              disabled={isLoading}
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? "repo-url-error" : undefined}
              className={`w-full flex-1 rounded-lg border bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                error
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-300 focus:border-emerald-500 focus:ring-emerald-100"
              }`}
            />

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold whitespace-nowrap text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-emerald-400"
            >
              {isLoading && (
                <span
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                />
              )}
              {isLoading ? "Analyzing…" : "Analyze Repository"}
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
      </form>

      {result && <Dashboard result={result} />}
    </div>
  );
}
