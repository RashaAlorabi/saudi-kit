import { clean } from "./digits.js";

export type SaudiIdType = "citizen" | "resident";

export interface NationalIdResult {
  isValid: boolean;
  /** Cleaned 10-digit value (when it could be cleaned). */
  value: string;
  /** "citizen" (starts with 1) or "resident" / Iqama (starts with 2). */
  type: SaudiIdType | null;
  error: NationalIdError | null;
}

export type NationalIdError = "EMPTY" | "INVALID_LENGTH" | "NOT_NUMERIC" | "INVALID_PREFIX" | "INVALID_CHECKSUM";

/**
 * Validate a Saudi National ID or Iqama number.
 * التحقق من رقم الهوية الوطنية أو الإقامة.
 *
 * Rules: 10 digits, first digit 1 (citizen) or 2 (resident),
 * and a valid Luhn checksum.
 */
export function validateNationalId(input: string | number): NationalIdResult {
  const value = clean(input ?? "");
  const fail = (error: NationalIdError): NationalIdResult => ({ isValid: false, value, type: null, error });

  if (value.length === 0) return fail("EMPTY");
  if (!/^\d+$/.test(value)) return fail("NOT_NUMERIC");
  if (value.length !== 10) return fail("INVALID_LENGTH");

  const first = value[0];
  if (first !== "1" && first !== "2") return fail("INVALID_PREFIX");

  let sum = 0;
  for (let i = 0; i < 10; i++) {
    let d = Number(value[i]);
    if (i % 2 === 0) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  if (sum % 10 !== 0) return fail("INVALID_CHECKSUM");

  return { isValid: true, value, type: first === "1" ? "citizen" : "resident", error: null };
}

/** Shortcut: returns true/false only. */
export function isNationalId(input: string | number): boolean {
  return validateNationalId(input).isValid;
}
