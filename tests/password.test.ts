import { getPasswordStrength } from "../src/password/strength";
import { describe, test, expect } from "vitest";

describe("getPasswordStrength", () => {
    test("common password scores 0", () => {
        expect(getPasswordStrength("password123").score).toBe(0);
    });

    test("empty password scores 0", () => {
        expect(getPasswordStrength("").score).toBe(0);
    });

    test("short password is weak", () => {
        expect(getPasswordStrength("abc").score).toBe(0);
        expect(getPasswordStrength("Aa1!").score).toBeLessThanOrEqual(1);
    });

    test("medium password scores 3", () => {
        expect(getPasswordStrength("Hello123").score).toBe(3);
    });

    test("long mixed password scores 4", () => {
        expect(getPasswordStrength("Tr0ub4dor&3xYz!").score).toBe(4);
    });

    test("gives feedback for missing parts", () => {
        expect(getPasswordStrength("Hello123").feedback).toContain(
            "Add a symbol like ! or &."
        );
    });
});