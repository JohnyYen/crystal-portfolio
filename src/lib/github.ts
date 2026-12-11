import fallbackData from "../data/fallback.json";
import type { Archive, Project } from "./types";

/**
 * Builds the project archive from the GitHub REST API.
 *
 * Only public, non-fork repositories carrying `topic` enter the archive.
 * Runs at build time, so a token (if provided) never reaches the browser.
 *
 * On any failure (network, rate limit, bad response) it returns the local
 * fallback archive with `source: "fallback"` so the page can say so honestly.
 */

const API = "https://api.github.com";
const PER_PAGE = 100;
const MAX_PAGES = 10;

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  topics?: string[];
  language: string | null;
  stargazers_count: number;
  pushed_at: string | null;
  fork: boolean;
  archived: boolean;
}

export interface GetProjectsOptions {
  user: string;
  topic: string;
  token?: string;
}

function normalize(repo: GitHubRepo): Project {
  return {
    name: repo.name,
    description: repo.description ?? "",
    url: repo.html_url,
    homepage: repo.homepage ?? "",
    topics: repo.topics ?? [],
    language: repo.language,
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
  };
}

function headers(token?: string): Record<string, string> {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "crystal-portfolio-build",
  };
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

/** Parses the `Link` header and returns the rel="next" URL, if any. */
function nextPage(link: string | null): string | null {
  if (!link) return null;
  const match = link.split(",").find((part) => part.includes('rel="next"'));
  if (!match) return null;
  const url = match.match(/<([^>]+)>/);
  return url ? url[1] : null;
}

async function fetchAllRepos(opts: GetProjectsOptions): Promise<GitHubRepo[]> {
  const repos: GitHubRepo[] = [];
  let url: string | null =
    `${API}/users/${encodeURIComponent(opts.user)}/repos` +
    `?per_page=${PER_PAGE}&type=owner&sort=pushed`;

  for (let page = 0; url && page < MAX_PAGES; page++) {
    const res = await fetch(url, { headers: headers(opts.token) });
    if (!res.ok) {
      throw new Error(`GitHub responded ${res.status} ${res.statusText}`);
    }
    const batch = (await res.json()) as GitHubRepo[];
    repos.push(...batch);
    if (batch.length < PER_PAGE) break;
    url = nextPage(res.headers.get("link"));
  }

  return repos;
}

function fallbackArchive(note: string): Archive {
  const projects = fallbackData.projects as Project[];
  return { projects, source: "fallback", note };
}

export async function getProjects(opts: GetProjectsOptions): Promise<Archive> {
  if (!opts.user) return fallbackArchive("GITHUB_USER is not set");

  try {
    const repos = await fetchAllRepos(opts);
    const projects = repos
      .filter((r) => !r.fork && !r.archived)
      .filter((r) => (r.topics ?? []).includes(opts.topic))
      .map(normalize)
      .sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name));

    if (projects.length === 0) {
      return fallbackArchive(
        `No public repository of ${opts.user} carries the topic "${opts.topic}" yet`,
      );
    }

    return { projects, source: "github" };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    return fallbackArchive(reason);
  }
}

/**
 * Convenience wrapper reading the build environment.
 * GITHUB_TOKEN is optional; GITHUB_USER and GITHUB_TOPIC are required.
 */
export function getProjectsFromEnv(env: Record<string, string | undefined>): Promise<Archive> {
  return getProjects({
    user: env.GITHUB_USER ?? "",
    topic: env.GITHUB_TOPIC ?? "portfolio",
    token: env.GITHUB_TOKEN || undefined,
  });
}
