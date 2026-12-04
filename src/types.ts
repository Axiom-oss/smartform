export interface FieldRule {
    required?: boolean;
    type?: "email" | "phone" | "password";
    minLength?: number;
    custom?: (value: string) => string | null;
}
export type Schema = Record<string, FieldRule>;
export type Values = Record<string, string>;
export interface ValidationResult {
    valid: boolean;
    errors: Record<string, string>;
}
export interface PasswordStrength {
    score: 0 | 1 | 2 | 3 | 4;
    label: "very weak" | "weak" | "fair" | "good" | "strong";
}
