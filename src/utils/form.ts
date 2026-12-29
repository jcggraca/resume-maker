export function cleanUrl(url: string): string {
  return url
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/$/, "");
}

export function ensureProtocol(url: string): string {
  const trimmed = url.trim();
  return /^(?:https?:\/\/|mailto:)/i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
}

export const entryName = (name: string, kind: string, order: number): string =>
  name.trim() || `${kind} ${order + 1}`;

export function joinFilled(values: string[], separator: string): string {
  return values.filter((value) => value.trim()).join(separator);
}

export const keepWhole = (word: string) =>
  word.length > 40 ? (word.match(/.{1,10}/gu) ?? [word]) : [word];
