export interface SaudiBank {
  /** Two-digit SAMA code found at IBAN positions 5-6. */
  code: string;
  nameEn: string;
  nameAr: string;
  swift: string;
  /** Set for codes of banks that merged into another bank. */
  mergedInto?: string;
}

/**
 * Saudi bank codes used inside IBANs.
 * Verify against SAMA before each release: https://www.sama.gov.sa
 */
export const SAUDI_BANKS: readonly SaudiBank[] = [
  { code: "01", nameEn: "Saudi Central Bank (SAMA)", nameAr: "البنك المركزي السعودي", swift: "SAMASARI" },
  { code: "05", nameEn: "Alinma Bank", nameAr: "مصرف الإنماء", swift: "INMASARI" },
  { code: "10", nameEn: "Saudi National Bank", nameAr: "البنك الأهلي السعودي", swift: "NCBKSAJE" },
  { code: "15", nameEn: "Bank AlBilad", nameAr: "بنك البلاد", swift: "ALBISARI" },
  { code: "20", nameEn: "Riyad Bank", nameAr: "بنك الرياض", swift: "RIBLSARI" },
  { code: "30", nameEn: "Arab National Bank", nameAr: "البنك العربي الوطني", swift: "ARNBSARI" },
  { code: "40", nameEn: "Samba Financial Group", nameAr: "مجموعة سامبا المالية", swift: "SAMBSARI", mergedInto: "10" },
  { code: "45", nameEn: "Saudi Awwal Bank (SAB)", nameAr: "البنك السعودي الأول", swift: "SABBSARI" },
  { code: "50", nameEn: "Alawwal Bank", nameAr: "البنك الأول", swift: "AAALSARI", mergedInto: "45" },
  { code: "55", nameEn: "Banque Saudi Fransi", nameAr: "البنك السعودي الفرنسي", swift: "BSFRSARI" },
  { code: "60", nameEn: "Bank AlJazira", nameAr: "بنك الجزيرة", swift: "BJAZSAJE" },
  { code: "65", nameEn: "Saudi Investment Bank", nameAr: "البنك السعودي للاستثمار", swift: "SIBCSARI" },
  { code: "76", nameEn: "Bank Muscat", nameAr: "بنك مسقط", swift: "BMUSSARI" },
  { code: "80", nameEn: "Al Rajhi Bank", nameAr: "مصرف الراجحي", swift: "RJHISARI" },
];

export function findBankByCode(code: string): SaudiBank | null {
  return SAUDI_BANKS.find((b) => b.code === code) ?? null;
}
