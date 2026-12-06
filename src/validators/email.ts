export function validateEmail(
  value: string | undefined,
  message: string = "Invalid email address"
): string | null {
  if (value === undefined || value.trim() === "") {
    return null;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(value.trim())) {
    return message;
  }

  return null;
}