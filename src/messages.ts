import type { NationalIdError } from "./national-id.js";
import type { IbanError } from "./iban.js";
import type { PhoneError } from "./phone.js";

export type ErrorCode = NationalIdError | IbanError | PhoneError;
export type Locale = "ar" | "en";

const MESSAGES: Record<ErrorCode, Record<Locale, string>> = {
  EMPTY: { ar: "الحقل فارغ", en: "Value is empty" },
  NOT_NUMERIC: { ar: "يجب أن يحتوي على أرقام فقط", en: "Must contain digits only" },
  INVALID_LENGTH: { ar: "عدد الخانات غير صحيح", en: "Invalid length" },
  INVALID_PREFIX: { ar: "يجب أن يبدأ الرقم بـ 1 أو 2", en: "Must start with 1 or 2" },
  INVALID_CHECKSUM: { ar: "الرقم غير صحيح", en: "Invalid checksum" },
  INVALID_COUNTRY: { ar: "يجب أن يبدأ الآيبان بـ SA", en: "IBAN must start with SA" },
  INVALID_FORMAT: { ar: "الصيغة غير صحيحة", en: "Invalid format" },
};

/** Get a human-readable error message in Arabic or English. */
export function errorMessage(code: ErrorCode, locale: Locale = "ar"): string {
  return MESSAGES[code][locale];
}
