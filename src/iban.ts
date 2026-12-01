import { clean } from "./digits.js";
import { findBankByCode, type SaudiBank } from "./banks.js";

export type IbanError = "EMPTY" | "INVALID_COUNTRY" | "INVALID_LENGTH" | "INVALID_FORMAT" | "INVALID_CHECKSUM";

export interface IbanResult {
  isValid: boolean;
  /** Cleaned, upper-case IBAN. */
  value: string;
  /** Grouped for display: "SA03 8000 0000 6080 1016 7519". */
  formatted: string | null;
  bankCode: string | null;
  /** Bank details, or null if the code is not in the list. */
  bank: SaudiBank | null;
  accountNumber: string | null;
  error: IbanError | null;
}

function mod97(numeric: string): number {
  let rem = 0;
  for (const ch of numeric) rem = (rem * 10 + Number(ch)) % 97;
  return rem;
}

/**
 * Validate a Saudi IBAN and identify its bank.
 * التحقق من الآيبان السعودي ومعرفة اسم البنك.
 *
 * Format: SA + 2 check digits + 2-digit bank code + 18-character account.
 */
export function validateIban(input: string): IbanResult {
  const value = clean(input ?? "").toUpperCase();
  const fail = (error: IbanError): IbanResult => ({
    isValid: false, value, formatted: null, bankCode: null, bank: null, accountNumber: null, error,
  });

  if (value.length === 0) return fail("EMPTY");
  if (!value.startsWith("SA")) return fail("INVALID_COUNTRY");
  if (value.length !== 24) return fail("INVALID_LENGTH");
  if (!/^SA\d{4}[0-9A-Z]{18}$/.test(value)) return fail("INVALID_FORMAT");

  const rearranged = value.slice(4) + value.slice(0, 4);
  const numeric = rearranged.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  if (mod97(numeric) !== 1) return fail("INVALID_CHECKSUM");

  const bankCode = value.slice(4, 6);
  return {
    isValid: true,
    value,
    formatted: value.match(/.{1,4}/g)!.join(" "),
    bankCode,
    bank: findBankByCode(bankCode),
    accountNumber: value.slice(6),
    error: null,
  };
}

export function isIban(input: string): boolean {
  return validateIban(input).isValid;
}
