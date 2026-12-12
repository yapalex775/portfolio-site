import { fromMarkdown } from "mdast-util-from-markdown";
import type { Nodes, Root } from "mdast";

const MAX_BODY_LENGTH = 2000;

const allowedTypes = new Set<Nodes["type"]>([
  "root",
  "paragraph",
  "text",
  "strong",
  "emphasis",
  "inlineCode",
  "link",
  "list",
  "listItem",
  "break",
]);

const rejectionReasons: Partial<Record<Nodes["type"], string>> = {
  html: "raw HTML is not allowed",
  heading: "headings are not allowed",
  image: "images are not allowed",
  imageReference: "images are not allowed",
  linkReference: "reference-style links are not allowed",
  definition: "link definitions are not allowed",
  code: "code blocks are not allowed",
  blockquote: "blockquotes are not allowed",
  thematicBreak: "horizontal rules are not allowed",
};

const allowedLink = (url: string) => /^https:\/\//.test(url) || /^mailto:[^\s@]+@[^\s@]+$/.test(url);

/** Thrown by `parseBody`; `errors` holds one `file:line — message` entry per problem. */
export class BodyValidationError extends Error {
  readonly errors: readonly string[];

  constructor(errors: readonly string[]) {
    super(errors.join("\n"));
    this.name = "BodyValidationError";
    this.errors = errors;
  }
}

/**
 * Parses the Markdown body to an mdast AST and validates it against an
 * allowlist of node types and link protocols. Throws a BodyValidationError
 * listing every distinct problem as `file:line — message`.
 */
export function parseBody(md: string, file: string, bodyStartLine = 1): Root {
  const trimmed = md.trim();
  if (trimmed.length < 1 || trimmed.length > MAX_BODY_LENGTH) {
    throw new BodyValidationError([
      `${file}: body — must be 1–${MAX_BODY_LENGTH} characters (got ${trimmed.length})`,
    ]);
  }

  const tree = fromMarkdown(md);
  // A Set drops repeats such as the opening and closing tags of `<b>hi</b>` on one line.
  const errors = new Set<string>();

  const visit = (node: Nodes) => {
    const line = (node.position?.start.line ?? 1) + bodyStartLine - 1;
    if (!allowedTypes.has(node.type)) {
      const reason = rejectionReasons[node.type] ?? `Markdown node type "${node.type}" is not allowed`;
      errors.add(`${file}:${line} — ${reason}`);
      return;
    }
    if (node.type === "link" && !allowedLink(node.url)) {
      errors.add(`${file}:${line} — link "${node.url}" is not allowed (only https: and mailto: links)`);
    }
    if ("children" in node) {
      for (const child of node.children) visit(child);
    }
  };
  visit(tree);

  if (errors.size > 0) {
    throw new BodyValidationError([...errors]);
  }
  return tree;
}
