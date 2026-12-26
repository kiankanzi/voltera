/** Persian and Arabic digits as 0 to 9. */
export function latinDigits(text: string) {
  return text.replace(/[\u06f0-\u06f9\u0660-\u0669]/g, (digit) =>
    String(digit.charCodeAt(0) & 15),
  );
}
