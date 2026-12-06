import { describe, it, expect } from "vitest";
import { validatePhone, SUPPORTED_COUNTRIES } from "../src/validators/phone";

describe("validatePhone - international numbers", () => {
  const validNumbers: Record<string, string> = {
    LK: "+94771234567",
    US: "+12025550123",
    CA: "+14165550123",
    GB: "+447911123456",
    IN: "+919876543210",
    AU: "+61412345678",
    DE: "+4915123456789",
    FR: "+33612345678",
    CN: "+8613812345678",
    JP: "+819012345678",
    AE: "+971501234567",
    SG: "+6591234567",
    PK: "+923001234567",
    BD: "+8801712345678",
    MY: "+60123456789",
    BR: "+5511987654321",
  };

  for (const [country, number] of Object.entries(validNumbers)) {
    it(`accepts a valid ${country} number`, () => {
      expect(validatePhone(number)).toBeNull();
    });
  }

  it("has a test number for every supported country", () => {
    expect(Object.keys(validNumbers).sort()).toEqual([...SUPPORTED_COUNTRIES].sort());
  });

  it("accepts spaces, dashes and brackets", () => {
    expect(validatePhone("+1 (202) 555-0123")).toBeNull();
    expect(validatePhone("+94 77 123 4567")).toBeNull();
  });

  it("rejects a number that is too short", () => {
    expect(validatePhone("+94123")).toBe("Invalid phone number");
  });

  it("rejects an unknown country code", () => {
    expect(validatePhone("+999123456789")).toBe("Invalid phone number");
  });

  it("rejects letters", () => {
    expect(validatePhone("+9477123ab67")).toBe("Invalid phone number");
  });

  it("rejects a US number with an invalid area code", () => {
    expect(validatePhone("+11234567890")).toBe("Invalid phone number");
  });
});

describe("validatePhone - local numbers and country option", () => {
  it("accepts a local LK number when country is given", () => {
    expect(validatePhone("0771234567", "Invalid phone number", "LK")).toBeNull();
  });

  it("rejects a local number when no country is given", () => {
    expect(validatePhone("0771234567")).toBe("Invalid phone number");
  });

  it("rejects an international number from another country", () => {
    expect(validatePhone("+94771234567", "Invalid phone number", "IN")).toBe(
      "Invalid phone number"
    );
  });

  it("returns a custom error message", () => {
    expect(validatePhone("123", "Bad phone")).toBe("Bad phone");
  });

  it("returns null for an empty value", () => {
    expect(validatePhone("")).toBeNull();
    expect(validatePhone(undefined)).toBeNull();
  });
});