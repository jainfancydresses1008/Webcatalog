export function limitMetaDescription(
  value: string,
  maxLength = 160,
): string {
  const text = value.replace(/\s+/g, " ").trim();

  if (text.length <= maxLength) {
    return text;
  }

  const shortened = text.slice(0, maxLength - 1);
  const lastSpace = shortened.lastIndexOf(" ");

  return `${shortened.slice(0, lastSpace > 100 ? lastSpace : maxLength - 1).trim()}…`;
}