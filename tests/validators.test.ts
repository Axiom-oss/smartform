import { describe, it, expect } from "vitest";
import { validateRequired } from "../src/validators/required";

describe("validateRequired", () => {
  it("returns an error for an empty string", () => {
    expect(validateRequired("")).toBe("This field is required");
  });

  it("returns an error for only spaces", () => {
    expect(validateRequired("   ")).toBe("This field is required");
  });

  it("returns an error for undefined", () => {
    expect(validateRequired(undefined)).toBe("This field is required");
  });

  it("returns a custom error message", () => {
    expect(validateRequired("", "Name is required")).toBe("Name is required");
  });

  it("returns null for a valid value", () => {
    expect(validateRequired("Ranuthi")).toBeNull();
  });
});