import type { InBothLanguages } from "@/content/stations/types";

export type CarId = "e70" | "gre" | "ej7" | "fx" | "ens1" | "q4" | "avatr11";

export type Car = {
  id: CarId;
  name: InBothLanguages;
  /** Size of the battery. */
  kwh: number;
  /** The range that its maker states. On a motorway it is much shorter. */
  km: number;
};

/**
 * Fully electric cars that are sold in Iran, by range. Batteries and ranges as
 * Iranian sellers and car magazines give them: Iran Khodro (Dongfeng E70, Luna
 * GRE), Kerman Motor (KMC EJ7), Modiran Khodro (Fownix FX EV), Moein Khodro
 * (Honda e:NS1), Nadin Khodro (Audi Q4 e-tron) and Avatr 11. The README lists
 * the pages.
 */
export const cars: Car[] = [
  {
    id: "e70",
    name: { fa: "دانگ‌فنگ E70", en: "Dongfeng E70" },
    kwh: 47.5,
    km: 400,
  },
  { id: "gre", name: { fa: "لونا GRE", en: "Luna GRE" }, kwh: 43.9, km: 400 },
  {
    id: "ej7",
    name: { fa: "کی‌ام‌سی EJ7", en: "KMC EJ7" },
    kwh: 50.1,
    km: 402,
  },
  {
    id: "fx",
    name: { fa: "فونیکس FX برقی", en: "Fownix FX EV" },
    kwh: 61.1,
    km: 430,
  },
  {
    id: "ens1",
    name: { fa: "هوندا e:NS1", en: "Honda e:NS1" },
    kwh: 68.8,
    km: 510,
  },
  {
    id: "q4",
    name: { fa: "آئودی Q4 e-tron", en: "Audi Q4 e-tron" },
    kwh: 84.8,
    km: 560,
  },
  {
    id: "avatr11",
    name: { fa: "آواتار ۱۱", en: "Avatr 11" },
    kwh: 116,
    km: 680,
  },
];
