# saudi-kit 🇸🇦

Saudi validators and helpers for JavaScript and TypeScript, with zero dependencies.
أدوات تحقق سعودية لـ JavaScript وTypeScript، بدون أي اعتماديات.

- ✅ National ID / Iqama: الهوية الوطنية والإقامة
- ✅ IBAN with bank lookup: الآيبان مع اسم البنك
- ✅ Mobile numbers: أرقام الجوال
- ✅ Accepts Eastern Arabic digits (١٢٣) and separators: يقبل الأرقام العربية والمسافات
- ✅ Error messages in Arabic and English: رسائل خطأ بالعربي والإنجليزي

## Install · التثبيت

```bash
npm install saudi-kit
```

## Usage · الاستخدام

### National ID · الهوية الوطنية

```ts
import { validateNationalId, isNationalId } from "saudi-kit";

validateNationalId("1012345672");
// { isValid: true, value: "1012345672", type: "citizen", error: null }

validateNationalId("٢١٠٩٨٧٦٥٤٦").type; // "resident"
isNationalId("1012345673");             // false
```

### IBAN · الآيبان

```ts
import { validateIban } from "saudi-kit";

const r = validateIban("sa03 8000 0000 6080 1016 7519");
r.isValid;      // true
r.formatted;    // "SA03 8000 0000 6080 1016 7519"
r.bank?.nameAr; // "مصرف الراجحي"
r.bank?.nameEn; // "Al Rajhi Bank"
r.bank?.swift;  // "RJHISARI"
```

### Mobile · الجوال

```ts
import { validatePhone } from "saudi-kit";

validatePhone("٠٥٠١٢٣٤٥٦٧");
// { isValid: true, e164: "+966501234567", local: "0501234567", ... }

validatePhone("+966 55 123 4567").local; // "0551234567"
```

### Error messages · رسائل الخطأ

```ts
import { validateIban, errorMessage } from "saudi-kit";

const r = validateIban("SA0480000000608010167519");
errorMessage(r.error!, "ar"); // "الرقم غير صحيح"
errorMessage(r.error!, "en"); // "Invalid checksum"
```

## Shared test vectors · حالات اختبار مشتركة

`test-vectors/vectors.json` holds the test cases every language port must pass. That is how the TypeScript, Python and PHP versions stay in sync.

الملف `test-vectors/vectors.json` فيه حالات الاختبار اللي لازم تنجح فيها كل نسخة من المكتبة بأي لغة، عشان تعطي كل اللغات نفس النتيجة.

## Roadmap · خطة التطوير

- [ ] VAT number and Commercial Registration: الرقم الضريبي والسجل التجاري
- [ ] Tafqeet in Riyals and Halalas: التفقيط بالريال والهللة
- [ ] Zod / Laravel / Pydantic integrations
- [ ] Python and PHP ports

## Disclaimer · تنبيه

These checks look only at format and checksum. They don't confirm that a person, account or number exists. Bank codes follow SAMA; please open an issue if one changes.

التحقق هنا من الصيغة والخانة الحسابية فقط، ولا يثبت إن الشخص أو الحساب أو الرقم موجود فعلاً.

## License

MIT
