import { describe, it, expect } from "vitest";
import { validateEmail } from "../src/validators/email";

describe("validateEmail", () => {
  it("returns null for a valid email", () => {
    expect(validateEmail("test@example.com")).toBeNull();
  });

  it("accepts an email with surrounding spaces", () => {
    expect(validateEmail("  test@example.com  ")).toBeNull();
  });

  it("returns an error when @ is missing", () => {
    expect(validateEmail("testexample.com")).toBe("Invalid email address");
  });

  it("returns an error when the domain is missing", () => {
    expect(validateEmail("test@")).toBe("Invalid email address");
  });

  it("returns an error when there is no dot in the domain", () => {
    expect(validateEmail("test@example")).toBe("Invalid email address");
  });

  it("returns an error for an email with spaces inside", () => {
    expect(validateEmail("te st@example.com")).toBe("Invalid email address");
  });

  it("returns a custom error message", () => {
    expect(validateEmail("bad", "Bad email")).toBe("Bad email");
  });

  it("returns null for an empty value", () => {
    expect(validateEmail("")).toBeNull();
  });
});