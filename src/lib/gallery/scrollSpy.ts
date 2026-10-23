/**
 * Which section is "current" while the page scrolls: the last one (in page order) whose top has
 * reached the line just under the sticky bars. Before the first section reaches it, the first one.
 */
export function pickActive(
  sections: Array<{ id: string; top: number }>,
  threshold: number,
): string | undefined {
  let active = sections[0]?.id;
  for (const section of sections) {
    if (section.top <= threshold) active = section.id;
  }
  return active;
}
