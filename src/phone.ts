import { clean } from "./digits.js";

export type PhoneError = "EMPTY" | "NOT_NUMERIC" | "INVALID_FORMAT";

export interface PhoneResult {
  isValid: boolean;
  /** Input after cleaning. */
  value: string;
  /** International E.164 format: +9665XXXXXXXX */
  e164: string | null;
  /** Local format: 05XXXXXXXX */
  local: string | null;
  error: PhoneError | null;
}

/**
 * Validate a Saudi mobile number and return it in standard formats.
 * التحقق من رقم الجوال السعودي وتنسيقه.
 *
 * Accepts: 05XXXXXXXX, 5XXXXXXXX, 9665XXXXXXXX, +9665XXXXXXXX, 009665XXXXXXXX
 * Note: the carrier is not returned on purpose — number portability makes it unreliable.
 */
export function validatePhone(input: string | number): PhoneResult {
  const value = clean(input ?? "");
  const fail = (error: PhoneError): PhoneResult => ({ isValid: false, value, e164: null, local: null, error });

  if (value.length === 0) return fail("EMPTY");
  if (!/^\+?\d+$/.test(value)) return fail("NOT_NUMERIC");

  const digits = value.replace(/^\+/, "");
  const match = digits.match(/^(?:00966|966|0)?(5\d{8})$/);
  if (!match) return fail("INVALID_FORMAT");

  const national = match[1];
  return { isValid: true, value, e164: `+966${national}`, local: `0${national}`, error: null };
}

export function isPhone(input: string | number): boolean {
  return validatePhone(input).isValid;
}
