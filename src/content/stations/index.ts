import { east } from "@/content/stations/east";
import { isfahan } from "@/content/stations/isfahan";
import { karaj } from "@/content/stations/karaj";
import { mashhad } from "@/content/stations/mashhad";
import { north } from "@/content/stations/north";
import { qom } from "@/content/stations/qom";
import { shiraz } from "@/content/stations/shiraz";
import { south } from "@/content/stations/south";
import { tehran } from "@/content/stations/tehran";
import type {
  AreaId,
  CityId,
  InBothLanguages,
  OperatorId,
  RegionId,
  Station,
} from "@/content/stations/types";
import { west } from "@/content/stations/west";
import { isFast, isOpen, statusOf, strongest } from "@/lib/stations";

type Area<Id extends AreaId> = {
  id: Id;
  name: InBothLanguages;
  stations: Station[];
};

/**
 * Public charging stations in Iran, the strongest station of each area first
 * and those that are not open at the end. They belong to the operators below,
 * not to Voltera.
 *
 * Positions and plugs come from Open Charge Map (CC BY 4.0, checked there in
 * February 2026). Stations that it does not have come from the operators' and
 * cities' own announcements, news reports, drivers' lists and the list of a car
 * maker (MVM), and are placed on OpenStreetMap. Every station names its sources;
 * what only one of them has is shown as reported, not as confirmed.
 */
const cities: Area<CityId>[] = [
  { id: "tehran", name: { fa: "تهران", en: "Tehran" }, stations: tehran },
  { id: "mashhad", name: { fa: "مشهد", en: "Mashhad" }, stations: mashhad },
  { id: "isfahan", name: { fa: "اصفهان", en: "Isfahan" }, stations: isfahan },
  { id: "karaj", name: { fa: "کرج", en: "Karaj" }, stations: karaj },
  { id: "shiraz", name: { fa: "شیراز", en: "Shiraz" }, stations: shiraz },
];

export const regions: Area<RegionId>[] = [
  {
    id: "north",
    name: { fa: "گیلان و مازندران", en: "Gilan and Mazandaran" },
    stations: north,
  },
  {
    id: "south",
    name: { fa: "مرکز و جنوب", en: "Centre and south" },
    stations: south,
  },
  {
    id: "west",
    name: { fa: "غرب کشور", en: "Western Iran" },
    stations: west,
  },
  {
    id: "east",
    name: { fa: "شرق کشور", en: "Eastern Iran" },
    stations: east,
  },
  {
    id: "qom",
    name: { fa: "قم و آزادراه‌هایش", en: "Qom and its freeways" },
    stations: qom,
  },
];

export const areas: Area<AreaId>[] = [...cities, ...regions];

export const stations = areas.flatMap((area) => area.stations);

export const operators: Record<OperatorId, InBothLanguages> = {
  mapna: { fa: "مپنا (شارینت)", en: "MAPNA (Sharinet)" },
  xvgo: { fa: "ایکس‌ویژن", en: "XV Go" },
  tesla: { fa: "تسلا شارژ", en: "Tesla Charge" },
  mashhad: { fa: "شهرداری مشهد", en: "Mashhad Municipality" },
  isfahan: { fa: "شهرداری اصفهان", en: "Isfahan Municipality" },
};

const open = stations.filter((station) => isOpen(statusOf(station)));

/** What the texts of the page say about the network, counted here. */
const STRONGEST = Math.max(...open.map(strongest));

export const facts = {
  stations: open.length,
  towns:
    cities.length + new Set(open.flatMap(({ town }) => town?.en ?? [])).size,
  confirmed: open.filter((station) => statusOf(station) === "confirmed").length,
  fast: open.filter(isFast).length,
  strongest: STRONGEST,
  atStrongest: open.filter((station) => strongest(station) === STRONGEST)
    .length,
};
