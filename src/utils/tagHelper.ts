const SYSTEM_TAG_REGEX = /^(prompt-\d{2}[/-]\d{2}[/-]\d{2}|Prompt \d{2} [A-Za-z]+ \d{4})$/i;

export function isSystemTag(tagName?: string | null): boolean {
  if (!tagName) return false;
  return SYSTEM_TAG_REGEX.test(tagName.trim());
}