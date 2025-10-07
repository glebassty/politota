export function extractAuthorName(raw: string | undefined): string {
  if (!raw) return "Unknown";

  const firstAuthor = raw.split(/,| and /)[0]?.trim() ?? "";
  const words = firstAuthor.split(/\s+/).filter(Boolean);

  return words.slice(0, 2).join(" ") || "Unknown";
}
