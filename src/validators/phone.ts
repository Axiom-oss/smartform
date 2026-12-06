export type CountryCode =
  | "LK" | "US" | "CA" | "GB" | "IN" | "AU" | "DE" | "FR"
  | "CN" | "JP" | "AE" | "SG" | "PK" | "BD" | "MY" | "BR";

interface PhoneFormat {
  dialCode: string;
  pattern: RegExp;
}

const PHONE_FORMATS: Record<CountryCode, PhoneFormat> = {
  LK: { dialCode: "94", pattern: /^7\d{8}$/ },
  US: { dialCode: "1", pattern: /^[2-9]\d{2}[2-9]\d{6}$/ },
  CA: { dialCode: "1", pattern: /^[2-9]\d{2}[2-9]\d{6}$/ },
  GB: { dialCode: "44", pattern: /^[1-9]\d{8,9}$/ },
  IN: { dialCode: "91", pattern: /^[6-9]\d{9}$/ },
  AU: { dialCode: "61", pattern: /^[2-478]\d{8}$/ },
  DE: { dialCode: "49", pattern: /^[1-9]\d{9,10}$/ },
  FR: { dialCode: "33", pattern: /^[1-9]\d{8}$/ },
  CN: { dialCode: "86", pattern: /^1[3-9]\d{9}$/ },
  JP: { dialCode: "81", pattern: /^[1-9]\d{8,9}$/ },
  AE: { dialCode: "971", pattern: /^(?:5\d{8}|[2-4679]\d{7})$/ },
  SG: { dialCode: "65", pattern: /^[689]\d{7}$/ },
  PK: { dialCode: "92", pattern: /^3\d{9}$/ },
  BD: { dialCode: "880", pattern: /^1[3-9]\d{8}$/ },
  MY: { dialCode: "60", pattern: /^1\d{8,9}$/ },
  BR: { dialCode: "55", pattern: /^[1-9]\d{9,10}$/ },
};

export const SUPPORTED_COUNTRIES = Object.keys(PHONE_FORMATS) as CountryCode[];

export function validatePhone(
  value: string | undefined,
  message: string = "Invalid phone number",
  country?: CountryCode
): string | null {
  if (value === undefined || value.trim() === "") {
    return null;
  }

  const cleaned = value.replace(/[\s\-().]/g, "");

  if (!/^\+?\d+$/.test(cleaned)) {
    return message;
  }

  const candidates = country
    ? [PHONE_FORMATS[country]]
    : Object.values(PHONE_FORMATS);

  
  if (cleaned.startsWith("+")) {
    const digits = cleaned.slice(1);
    const isValid = candidates.some(
      (format) =>
        digits.startsWith(format.dialCode) &&
        format.pattern.test(digits.slice(format.dialCode.length))
    );
    return isValid ? null : message;
  }

  if (!country) {
    return message;
  }

  const national = cleaned.startsWith("0") ? cleaned.slice(1) : cleaned;
  return PHONE_FORMATS[country].pattern.test(national) ? null : message;
}