export type PasswordScore = 0 | 1 | 2 | 3 | 4;

export interface PasswordStrength {
    score: PasswordScore;
    label: "very weak" | "weak" | "fair" | "strong" | "very strong";
    feedback: string[];
}

const LABELS: PasswordStrength["label"][] = [
    "very weak",
    "weak",
    "fair",
    "strong",
    "very strong",
];

// Lowercase on purpose: we compare against password.toLowerCase().
const COMMON_PASSWORDS = new Set([
    "password",
    "password1",
    "password123",
    "123456",
    "12345678",
    "123456789",
    "1234567890",
    "qwerty",
    "qwerty123",
    "abc123",
    "letmein",
    "welcome",
    "admin",
    "iloveyou",
    "monkey",
    "dragon",
    "football",
    "111111",
    "000000",
    "passw0rd",
]);

export function getPasswordStrength(password: string): PasswordStrength {
    const feedback: string[] = [];

    if (!password) {
        return { score: 0, label: LABELS[0], feedback: ["Enter a password."] };
    }

    if (COMMON_PASSWORDS.has(password.toLowerCase())) {
        return {
            score: 0,
            label: LABELS[0],
            feedback: ["This is a very common password. Choose something unique."],
        };
    }

    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    let points = 0;

    // Length: 1 point for 8+, 2 points for 12+
    if (password.length >= 12) points += 2;
    else if (password.length >= 8) points += 1;
    else feedback.push("Use at least 8 characters.");

    if (hasLower && hasUpper) points += 1;
    else feedback.push("Mix uppercase and lowercase letters.");

    if (hasNumber) points += 1;
    else feedback.push("Add a number.");

    if (hasSymbol) points += 1;
    else feedback.push("Add a symbol like ! or &.");

    // Max possible is 5, but the scale stops at 4.
    let score = Math.min(points, 4);

    // Short passwords can never be better than "weak".
    if (password.length < 8) score = Math.min(score, 1);

    return {
        score: score as PasswordScore,
        label: LABELS[score],
        feedback,
    };
}