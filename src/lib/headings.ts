export type PostHeading = { id: string; text: string };

/** Removes the markdown that can sit inside a heading line, leaving the words people read. */
function plainText(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

/** URL-safe id for a heading, for example "Before the day" becomes "before-the-day". */
export function slugifyHeading(text: string): string {
  return plainText(text)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

/** The "## " headings of a post, in order, with ids that match what the MDX renderer gives them. */
export function extractHeadings(markdown: string): PostHeading[] {
  const seen = new Map<string, number>();
  const headings: PostHeading[] = [];
  let inCode = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) inCode = !inCode;
    if (inCode) continue;
    const match = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match?.[1]) continue;
    const text = plainText(match[1]);
    const base = slugifyHeading(text) || "section";
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    headings.push({ id: count === 0 ? base : `${base}-${count + 1}`, text });
  }
  return headings;
}
