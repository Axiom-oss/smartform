export function validateRequired(
  value: string | undefined,
  message: string = "This field is required"
): string | null {
  if (value === undefined || value.trim() === "") {
    return message;
  }

  return null;
}