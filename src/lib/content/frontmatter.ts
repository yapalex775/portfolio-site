/**
 * Splits a Markdown file into its YAML frontmatter and body. Expects input that
 * already has a stripped BOM and `\n` line endings. `bodyStartLine` is the
 * 1-based file line where the body begins, used to report body errors.
 */
export function splitFrontmatter(source: string): { data: string; body: string; bodyStartLine: number } {
  if (!source.startsWith("---\n")) {
    throw new Error("file must start with a '---' frontmatter delimiter line");
  }
  const lines = source.split("\n");
  const end = lines.indexOf("---", 1);
  if (end === -1) {
    throw new Error("missing closing '---' frontmatter delimiter line");
  }
  return {
    data: lines.slice(1, end).join("\n"),
    body: lines.slice(end + 1).join("\n"),
    bodyStartLine: end + 2,
  };
}
