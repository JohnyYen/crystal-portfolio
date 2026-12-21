import type { Project } from "./types";

/**
 * View models for the Crystal Realm chapter carousel.
 *
 * The archive (GitHub API or local fallback) is the single source of truth:
 * every chapter shown in the realm corresponds to a real project, and no
 * case-study field is invented when the archive does not provide it.
 */

export type RealmPosition = "center" | "left" | "right" | "far-left" | "far-right";

export interface Chapter {
  /** Zero-based position in the archive. */
  index: number;
  /** Territory id used by the stage, e.g. "ch1". */
  territory: string;
  /** HUD line, e.g. "Chapter 01 · profilekit". */
  chapterLabel: string;
  /** Repository name. */
  name: string;
  /** Discipline line, e.g. "Open Source · Python". */
  category: string;
  description: string;
  tech: string[];
  url: string;
  homepage: string;
  stars: number;
  pushedAt: string | null;
  context: string;
  architecture: string;
  outcomes: string;
  /** Aether orb tint, cycled through the palette of the design. */
  tint: string;
}

export interface ArchiveStats {
  works: number;
  disciplines: number;
  stars: number;
}

const TINTS = [
  "rgba(143, 216, 236, 0.28)",
  "rgba(129, 156, 203, 0.30)",
  "rgba(201, 169, 97, 0.24)",
  "rgba(143, 216, 236, 0.32)",
  "rgba(116, 184, 212, 0.28)",
];

const MAX_TECH = 6;

export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

export function buildChapters(projects: Project[]): Chapter[] {
  return projects.map((project, index) => {
    const tech = [
      ...new Set(
        [project.language, ...project.topics].filter((item): item is string => Boolean(item)),
      ),
    ].slice(0, MAX_TECH);

    const pushed = formatDate(project.pushedAt);
    const outcomes = [
      project.stars > 0
        ? `${project.stars} star${project.stars === 1 ? "" : "s"} on GitHub`
        : "Publicly maintained on GitHub",
      pushed ? `Last push ${pushed}` : null,
      project.homepage ? `Live page · ${project.homepage}` : null,
    ]
      .filter((part): part is string => Boolean(part))
      .join(" · ");

    return {
      index,
      territory: `ch${index + 1}`,
      chapterLabel: `Chapter ${pad2(index + 1)} · ${project.name}`,
      name: project.name,
      category: project.language ? `Open Source · ${project.language}` : "Open Source",
      description: project.description || "A repository in the public archive.",
      tech,
      url: project.url,
      homepage: project.homepage,
      stars: project.stars,
      pushedAt: project.pushedAt,
      context: project.description || "Public repository without an extended description yet.",
      architecture: project.topics.length
        ? `Topics · ${project.topics.join(" · ")}`
        : "Repository structure documented on GitHub.",
      outcomes,
      tint: TINTS[index % TINTS.length],
    };
  });
}

export function archiveStats(projects: Project[]): ArchiveStats {
  const disciplines = new Set(
    projects.map((project) => project.language).filter((language): language is string => Boolean(language)),
  );
  return {
    works: projects.length,
    disciplines: disciplines.size,
    stars: projects.reduce((total, project) => total + project.stars, 0),
  };
}

/** Mirrors the client-side ring layout so the stage renders correctly before hydration. */
export function realmPosition(index: number, active: number, total: number): RealmPosition {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  if (diff === 0) return "center";
  if (diff === -1) return "left";
  if (diff === 1) return "right";
  return diff < 0 ? "far-left" : "far-right";
}
