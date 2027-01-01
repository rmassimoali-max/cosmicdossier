// Presentation helpers only: never change the stored birthplace or assessment keys.
export function formatBirthLocation(value: string): string {
  return value.replace(/\p{L}[\p{L}\p{M}]*/gu, (word) => {
    // Preserve existing mixed-case names and short uppercase abbreviations.
    if (word !== word.toLowerCase() && word !== word.toUpperCase()) return word;
    if (word === word.toUpperCase() && word.length <= 3) return word;
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
}

export function formatDossierLabel(id: string, separator = " "): string {
  return id
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(separator);
}

export function dossierParagraphs(body: string): string[] {
  return body
    .replace(/\\n/g, "\n")
    .split(/\n+/)
    .filter((paragraph) => paragraph.trim());
}

// Keep introductions with the first bullet rather than treating the entire
// (potentially multi-page) assessment lens as one indivisible block.
export function dossierOpeningLength(paragraphs: string[]): number {
  const firstBullet = paragraphs.findIndex((paragraph) => /^\s*•\s+/.test(paragraph));
  return firstBullet >= 0 ? firstBullet + 1 : Math.min(1, paragraphs.length);
}
