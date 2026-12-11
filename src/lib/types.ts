/**
 * Domain types for the project archive.
 *
 * `Project` is the normalized shape the UI consumes, independent of where the
 * data came from (GitHub API or the local fallback archive).
 */

export interface Project {
  /** Repository name, e.g. "profilekit". */
  name: string;
  /** Short description from GitHub, may be empty. */
  description: string;
  /** Canonical repository URL. */
  url: string;
  /** Live demo / project page, empty when none is configured. */
  homepage: string;
  /** GitHub topics (the archive filter reads this list). */
  topics: string[];
  /** Primary language as reported by GitHub, may be null. */
  language: string | null;
  /** Star count. */
  stars: number;
  /** Last push date (ISO 8601), null when unknown. */
  pushedAt: string | null;
}

/** Where the archive came from, surfaced honestly in the UI. */
export type ArchiveSource = "github" | "fallback";

export interface Archive {
  projects: Project[];
  source: ArchiveSource;
  /** Human-readable note when the source is the fallback. */
  note?: string;
}
