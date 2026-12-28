/** Digits of both languages, with what belongs to them: 1,234.5 or ۱۹٪. */
const NUMBER = /([\d۰-۹][\d۰-۹.,٫٬]*(?:\u200f?[%٪])?)/;

/** A quantity whose number is larger than the words around it. */
export function Amount({ children }: { children: string }) {
  return children
    .split(NUMBER)
    .map((part, index) => (index % 2 ? <b key={index}>{part}</b> : part));
}
