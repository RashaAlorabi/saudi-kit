/**
 * Convert Eastern Arabic (٠-٩) and Persian (۰-۹) digits to Western digits (0-9).
 * تحويل الأرقام العربية الشرقية والفارسية إلى أرقام غربية.
 */
export function normalizeDigits(input: string): string {
  return input.replace(/[٠-٩۰-۹]/g, (ch) => {
    const code = ch.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

/** Normalize digits and strip spaces, dashes, dots and other separators. */
export function clean(input: string | number): string {
  return normalizeDigits(String(input)).replace(/[\s\-_.()]/g, "");
}
