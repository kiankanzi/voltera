import { latinDigits } from "@/lib/digits";

/**
 * An Iranian mobile number as +989121234567, or `null` if it is not one. People
 * write it with 09, +98 or 0098, in groups, and with Persian or Latin digits.
 */
export function mobileNumber(text: string) {
  const digits = latinDigits(text).replace(/[\s().\u200c-\u200f-]/g, "");
  const match = /^(?:\+98|0098|98|0)?(9\d{9})$/.exec(digits);
  return match && `+98${match[1]}`;
}
