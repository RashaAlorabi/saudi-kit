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
 *
 * Not an official SAMA list. Codes were cross-checked against two
 * secondary sources (Dec 2026), and only codes both agree on are included.
 * SWIFT codes for 71-95 come from one of those sources only.
 * Left out until confirmed: 83 (State Bank of India), 87 (ICBC),
 * and BNP Paribas (sources disagree: 85 or 98).
 */
export const SAUDI_BANKS: readonly SaudiBank[] = [
  { code: "01", nameEn: "Saudi Central Bank (SAMA)", nameAr: "البنك المركزي السعودي", swift: "SAMASARI" },
  { code: "05", nameEn: "Alinma Bank", nameAr: "مصرف الإنماء", swift: "INMASARI" },
  { code: "10", nameEn: "Saudi National Bank", nameAr: "البنك الأهلي السعودي", swift: "NCBKSAJE" },
  { code: "15", nameEn: "Bank AlBilad", nameAr: "بنك البلاد", swift: "ALBISARI" },
  { code: "20", nameEn: "Riyad Bank", nameAr: "بنك الرياض", swift: "RIBLSARI" },
  { code: "30", nameEn: "Arab National Bank", nameAr: "البنك العربي الوطني", swift: "ARNBSARI" },
  { code: "40", nameEn: "Samba Financial Group", nameAr: "مجموعة سامبا المالية", swift: "NCBKSAJE", mergedInto: "10" },
  { code: "45", nameEn: "Saudi Awwal Bank (SAB)", nameAr: "البنك السعودي الأول", swift: "SABBSARI" },
  { code: "50", nameEn: "Alawwal Bank", nameAr: "البنك الأول", swift: "SABBSARI", mergedInto: "45" },
  { code: "55", nameEn: "Banque Saudi Fransi", nameAr: "البنك السعودي الفرنسي", swift: "BSFRSARI" },
  { code: "60", nameEn: "Bank AlJazira", nameAr: "بنك الجزيرة", swift: "BJAZSAJE" },
  { code: "65", nameEn: "Saudi Investment Bank", nameAr: "البنك السعودي للاستثمار", swift: "SIBCSARI" },
  { code: "71", nameEn: "National Bank of Bahrain", nameAr: "بنك البحرين الوطني", swift: "NBOBSARI" },
  { code: "75", nameEn: "National Bank of Kuwait", nameAr: "بنك الكويت الوطني", swift: "NBOKSAJE" },
  { code: "76", nameEn: "Bank Muscat", nameAr: "بنك مسقط", swift: "BMUSSARI" },
  { code: "80", nameEn: "Al Rajhi Bank", nameAr: "مصرف الراجحي", swift: "RJHISARI" },
  { code: "81", nameEn: "Deutsche Bank", nameAr: "دويتشه بنك", swift: "DEUTSARI" },
  { code: "82", nameEn: "National Bank of Pakistan", nameAr: "البنك الوطني الباكستاني", swift: "NBOPSARI" },
  { code: "84", nameEn: "Ziraat Bank", nameAr: "بنك زراعات التركي", swift: "TCZTSAJE" },
  { code: "86", nameEn: "JPMorgan Chase Bank", nameAr: "جي بي مورغان تشيس بنك", swift: "CHASSARI" },
  { code: "90", nameEn: "Gulf International Bank", nameAr: "بنك الخليج الدولي", swift: "GULFSARI" },
  { code: "95", nameEn: "Emirates NBD", nameAr: "بنك الإمارات دبي الوطني", swift: "EBILSARI" },
];

export function findBankByCode(code: string): SaudiBank | null {
  return SAUDI_BANKS.find((b) => b.code === code) ?? null;
}
