/** Declarations that start an animation must sit inside (prefers-reduced-motion: no-preference). */
export function unguardedAnimations(css: string): string[] {
  const stack: string[] = [];
  const offenders: string[] = [];
  let buffer = "";
  for (const char of css.replace(/\/\*[\s\S]*?\*\//g, "")) {
    if (char === "{") {
      stack.push(buffer.trim());
      buffer = "";
    } else if (char === "}") {
      stack.pop();
      buffer = "";
    } else if (char === ";") {
      const declaration = buffer.trim();
      buffer = "";
      const inKeyframes = stack.some((rule) => rule.startsWith("@keyframes"));
      const guarded = stack.some((rule) => rule.includes("prefers-reduced-motion: no-preference"));
      if (!inKeyframes && /^animation(-name)?\s*:/.test(declaration) && !guarded) {
        offenders.push(`${stack[stack.length - 1] ?? ""} { ${declaration} }`);
      }
    } else {
      buffer += char;
    }
  }
  return offenders;
}
