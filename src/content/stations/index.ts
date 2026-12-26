import { isfahan } from "@/content/stations/isfahan";
import { karaj } from "@/content/stations/karaj";
import { mashhad } from "@/content/stations/mashhad";
import { shiraz } from "@/content/stations/shiraz";
import { tehran } from "@/content/stations/tehran";
import type {
  CityId,
  InBothLanguages,
  OperatorId,
  Station,
} from "@/content/stations/types";

/**
 * Public charging stations in Iran's five largest cities, the largest first
 * and the strongest station of each city first. They belong to the operators
 * below, not to Voltera.
 *
 * Positions and plugs come from Open Charge Map (CC BY 4.0, checked there in
 * February 2026). Stations that it does not have come from the operators' and
 * cities' own announcements and are placed on OpenStreetMap. Addresses were
 * compared with other lists and the street map wherever that was possible.
 */
export const cities: {
  id: CityId;
  name: InBothLanguages;
  stations: Station[];
}[] = [
  { id: "tehran", name: { fa: "تهران", en: "Tehran" }, stations: tehran },
  { id: "mashhad", name: { fa: "مشهد", en: "Mashhad" }, stations: mashhad },
  { id: "isfahan", name: { fa: "اصفهان", en: "Isfahan" }, stations: isfahan },
  { id: "karaj", name: { fa: "کرج", en: "Karaj" }, stations: karaj },
  { id: "shiraz", name: { fa: "شیراز", en: "Shiraz" }, stations: shiraz },
];

export const operators: Record<OperatorId, InBothLanguages> = {
  mapna: { fa: "مپنا (شارینت)", en: "MAPNA (Sharinet)" },
  xvgo: { fa: "ایکس‌ویژن", en: "XV Go" },
  tesla: { fa: "تسلا شارژ", en: "Tesla Charge" },
  mashhad: { fa: "شهرداری مشهد", en: "Mashhad Municipality" },
  isfahan: { fa: "شهرداری اصفهان", en: "Isfahan Municipality" },
};
