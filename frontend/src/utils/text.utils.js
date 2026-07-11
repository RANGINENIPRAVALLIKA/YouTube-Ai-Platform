export function estimateReadingTime(text) {
  if (!text || typeof text !== "string") {
    return "1 min read";
  }

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

export function extractKeyPoints(text) {
  if (!text || typeof text !== "string") {
    return [];
  }

  const normalizedText = text
    .replaceAll("*", "\n")
    .replaceAll("-", "\n");

  return normalizedText
    .split("\n")
    .map((item) => item.trim())
    .filter((item) => item.length > 24)
    .slice(0, 5);
}

export async function copyText(value) {
  if (!value) return;
  await navigator.clipboard.writeText(value);
}
