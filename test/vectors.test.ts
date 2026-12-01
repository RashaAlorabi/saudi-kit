import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { validateNationalId, validateIban, validatePhone, normalizeDigits, errorMessage } from "../src/index.js";

const vectors = JSON.parse(readFileSync(new URL("../test-vectors/vectors.json", import.meta.url), "utf8"));

describe("nationalId (shared vectors)", () => {
  for (const v of vectors.nationalId) {
    it(`${JSON.stringify(v.input)} → ${v.isValid ? v.type : v.error}`, () => {
      const r = validateNationalId(v.input);
      expect(r.isValid).toBe(v.isValid);
      if (v.isValid) expect(r.type).toBe(v.type);
      else expect(r.error).toBe(v.error);
    });
  }
});

describe("iban (shared vectors)", () => {
  for (const v of vectors.iban) {
    it(`${JSON.stringify(v.input)} → ${v.isValid ? v.bankCode : v.error}`, () => {
      const r = validateIban(v.input);
      expect(r.isValid).toBe(v.isValid);
      if (v.isValid) {
        expect(r.bankCode).toBe(v.bankCode);
        expect(r.bank?.nameEn ?? null).toBe(v.bankNameEn);
        expect(r.formatted).toBe(v.formatted);
      } else expect(r.error).toBe(v.error);
    });
  }
});

describe("phone (shared vectors)", () => {
  for (const v of vectors.phone) {
    it(`${JSON.stringify(v.input)} → ${v.isValid ? v.e164 : v.error}`, () => {
      const r = validatePhone(v.input);
      expect(r.isValid).toBe(v.isValid);
      if (v.isValid) {
        expect(r.e164).toBe(v.e164);
        expect(r.local).toBe(v.local);
      } else expect(r.error).toBe(v.error);
    });
  }
});

describe("helpers", () => {
  it("normalizes Eastern Arabic and Persian digits", () => {
    expect(normalizeDigits("٠١٢٣٤٥٦٧٨٩")).toBe("0123456789");
    expect(normalizeDigits("۰۱۲۳۴۵۶۷۸۹")).toBe("0123456789");
  });
  it("accepts numbers as input", () => {
    expect(validateNationalId(1012345672).isValid).toBe(true);
  });
  it("returns Arabic and English error messages", () => {
    expect(errorMessage("INVALID_CHECKSUM", "ar")).toBe("الرقم غير صحيح");
    expect(errorMessage("INVALID_CHECKSUM", "en")).toBe("Invalid checksum");
  });
});
