import fs from "node:fs";
import path from "node:path";
import { isNode, LineCounter, parseDocument, visit as visitYaml } from "yaml";
import type { Root } from "mdast";
import { caseStudySchema, type ArchNode, type CaseStudyFrontmatter } from "./schema";
import { splitFrontmatter } from "./frontmatter";
import { BodyValidationError, parseBody } from "./markdown";

// Build-time only: this module reads the filesystem, so importing it into a
// "use client" component fails the build (like a backend-only Laravel service).

export type CaseStudy = CaseStudyFrontmatter & { body: Root };

const PROJECTS_DIR = path.join(process.cwd(), "src", "data", "projects");
const DISPLAY_DIR = "src/data/projects";
const MAX_FILE_BYTES = 64 * 1024;
const FILENAME_PATTERN = /^_?[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

/** Cross-field checks that the schema alone can't express (D-008 section D). */
function checkArchitecture(data: CaseStudyFrontmatter, file: string): string[] {
  const errors: string[] = [];
  const { nodes, edges } = data.architecture;
  const byId = new Map<string, ArchNode>();
  const cells = new Map<string, string>();

  nodes.forEach((node, i) => {
    const at = `${file}: architecture.nodes.${i}`;
    if (byId.has(node.id)) {
      errors.push(`${at}.id — duplicate node id "${node.id}"`);
    } else {
      byId.set(node.id, node);
    }
    const cell = `${node.col},${node.row}`;
    const occupant = cells.get(cell);
    if (occupant !== undefined) {
      errors.push(`${at} — node "${node.id}" shares cell (col ${node.col}, row ${node.row}) with "${occupant}"`);
    } else {
      cells.set(cell, node.id);
    }
  });

  const isOccupied = (col: number, row: number) => cells.has(`${col},${row}`);
  const seenPairs = new Set<string>();

  edges.forEach((edge, i) => {
    const at = `${file}: architecture.edges.${i}`;
    const from = byId.get(edge.from);
    const to = byId.get(edge.to);
    if (!from) errors.push(`${at}.from — unknown node id "${edge.from}"`);
    if (!to) errors.push(`${at}.to — unknown node id "${edge.to}"`);
    if (edge.from === edge.to) {
      errors.push(`${at} — an edge cannot connect a node to itself`);
      return;
    }
    if (!from || !to) return;

    const pair = [edge.from, edge.to].sort().join("|");
    if (seenPairs.has(pair)) {
      errors.push(
        `${at} — duplicate edge between "${edge.from}" and "${edge.to}" (use bidirectional: true instead)`,
      );
    }
    seenPairs.add(pair);

    if (from.row === to.row) {
      const [lo, hi] = from.col < to.col ? [from.col, to.col] : [to.col, from.col];
      for (let c = lo + 1; c < hi; c++) {
        if (isOccupied(c, from.row)) {
          errors.push(
            `${at} — straight edge "${edge.from}" → "${edge.to}" passes through occupied cell (col ${c}, row ${from.row})`,
          );
        }
      }
    } else {
      const [upper, lower] = from.row < to.row ? [from, to] : [to, from];
      for (let r = upper.row + 1; r < lower.row; r++) {
        if (isOccupied(lower.col, r)) {
          errors.push(
            `${at} — edge "${edge.from}" → "${edge.to}" passes through occupied cell (col ${lower.col}, row ${r})`,
          );
        }
      }
    }
  });

  return errors;
}

type LoadResult =
  | { kind: "ok"; project: CaseStudy; isTemplate: boolean }
  // `slug` is set when the frontmatter was valid, so duplicate slugs are still reported.
  | { kind: "error"; errors: string[]; slug?: string };

function loadFile(filename: string): LoadResult {
  const file = `${DISPLAY_DIR}/${filename}`;
  const fullPath = path.join(PROJECTS_DIR, filename);

  const size = fs.statSync(fullPath).size;
  if (size > MAX_FILE_BYTES) {
    return { kind: "error", errors: [`${file}: file is ${size} bytes; the limit is ${MAX_FILE_BYTES} bytes (64 KB)`] };
  }

  const source = fs.readFileSync(fullPath, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

  let split: ReturnType<typeof splitFrontmatter>;
  try {
    split = splitFrontmatter(source);
  } catch (e) {
    return { kind: "error", errors: [`${file}: ${(e as Error).message}`] };
  }

  const lineCounter = new LineCounter();
  const doc = parseDocument(split.data, { schema: "core", uniqueKeys: true, prettyErrors: true, lineCounter });
  if (doc.errors.length > 0 || doc.warnings.length > 0) {
    return {
      kind: "error",
      errors: [...doc.errors, ...doc.warnings].map((e) => `${file}: YAML — ${e.message}`),
    };
  }

  // Anchors (`&a`) are rejected too, not just aliases, so the documented rule holds.
  const anchorErrors: string[] = [];
  visitYaml(doc, (_key, node) => {
    if (isNode(node) && node.anchor) {
      // +1 because the frontmatter starts on file line 2 (after the opening `---`).
      const line = node.range ? lineCounter.linePos(node.range[0]).line + 1 : undefined;
      anchorErrors.push(
        `${file}${line !== undefined ? `:${line}` : ""}: YAML — anchor "&${node.anchor}" is not allowed (YAML anchors and aliases are disabled)`,
      );
    }
  });
  if (anchorErrors.length > 0) {
    return { kind: "error", errors: anchorErrors };
  }

  let raw: unknown;
  try {
    // maxAliasCount: 0 rejects every YAML alias (blocks "billion laughs" expansion).
    raw = doc.toJS({ maxAliasCount: 0 });
  } catch (e) {
    return { kind: "error", errors: [`${file}: YAML — ${(e as Error).message}`] };
  }

  const parsed = caseStudySchema.safeParse(raw);
  if (!parsed.success) {
    return {
      kind: "error",
      errors: parsed.error.issues.map(
        (issue) => `${file}: ${issue.path.length > 0 ? issue.path.map(String).join(".") : "(frontmatter)"} — ${issue.message}`,
      ),
    };
  }

  const errors = checkArchitecture(parsed.data, file);
  let body: Root | undefined;
  try {
    body = parseBody(split.body, file, split.bodyStartLine);
  } catch (e) {
    if (e instanceof BodyValidationError) {
      errors.push(...e.errors);
    } else {
      throw e;
    }
  }

  const isTemplate = filename.startsWith("_");
  if (!isTemplate && filename !== `${parsed.data.slug}.md`) {
    errors.push(`${file}: slug — "${parsed.data.slug}" must match the filename (expected "${filename.slice(0, -3)}")`);
  }

  if (errors.length > 0 || body === undefined) {
    return { kind: "error", errors, slug: isTemplate ? undefined : parsed.data.slug };
  }
  return { kind: "ok", project: { ...parsed.data, body }, isTemplate };
}

/**
 * Reads, validates and returns every published case study, sorted by `order`
 * then `slug`. Any invalid file throws one combined Error, failing the build.
 */
export function getProjects(): CaseStudy[] {
  const filenames = fs
    .readdirSync(PROJECTS_DIR)
    .filter((name) => name !== "README.md" && name.endsWith(".md"))
    .sort();

  const errors: string[] = [];
  const projects: CaseStudy[] = [];
  const slugOwners = new Map<string, string>();

  for (const filename of filenames) {
    if (!FILENAME_PATTERN.test(filename)) {
      errors.push(
        `${DISPLAY_DIR}/${filename}: invalid filename (use lowercase kebab-case, e.g. "my-project.md")`,
      );
      continue;
    }

    const result = loadFile(filename);
    if (result.kind === "ok" && result.isTemplate) continue;

    const slug = result.kind === "ok" ? result.project.slug : result.slug;
    if (slug !== undefined) {
      const owner = slugOwners.get(slug);
      if (owner !== undefined) {
        errors.push(`${DISPLAY_DIR}/${filename}: slug — "${slug}" is already used by ${owner}`);
      } else {
        slugOwners.set(slug, `${DISPLAY_DIR}/${filename}`);
      }
    }

    if (result.kind === "error") {
      errors.push(...result.errors);
      continue;
    }
    if (!result.project.draft) projects.push(result.project);
  }

  if (errors.length > 0) {
    throw new Error(`Invalid case study content:\n${errors.map((e) => `  - ${e}`).join("\n")}`);
  }

  return projects.sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}
