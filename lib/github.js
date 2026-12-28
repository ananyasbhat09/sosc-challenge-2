/**
 * Parses a GitHub repository URL or "github.com/owner/repo" string.
 * Returns { owner, repo } when valid, or null when invalid.
 */
export function parseRepoUrl(input) {
  if (typeof input !== "string") return null;

  let value = input.trim();
  if (value === "") return null;

  // Allow users to paste "github.com/owner/repo" without "https://".
  if (!/^https?:\/\//i.test(value)) {
    value = `https://${value}`;
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  if (url.username || url.password || url.port) return null;

  const host = url.hostname.toLowerCase();
  if (host !== "github.com" && host !== "www.github.com") return null;

  const parts = url.pathname.split("/").filter(Boolean);
  if (parts.length !== 2) return null;

  const owner = parts[0];
  let repo = parts[1];
  if (repo.toLowerCase().endsWith(".git")) {
    repo = repo.slice(0, -4);
  }

  const ownerPattern = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/;
  const repoPattern = /^[A-Za-z0-9._-]+$/;

  if (!ownerPattern.test(owner)) return null;
  if (!repoPattern.test(repo) || repo === "." || repo === "..") return null;

  return { owner, repo };
}
