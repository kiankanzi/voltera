import type { StaticImageData } from "next/image";

import east from "@/assets/maps/east.webp";
import iran from "@/assets/maps/iran.webp";
import isfahan from "@/assets/maps/isfahan.webp";
import karaj from "@/assets/maps/karaj.webp";
import mashhad from "@/assets/maps/mashhad.webp";
import north from "@/assets/maps/north.webp";
import qom from "@/assets/maps/qom.webp";
import shiraz from "@/assets/maps/shiraz.webp";
import south from "@/assets/maps/south.webp";
import tehran from "@/assets/maps/tehran.webp";
import west from "@/assets/maps/west.webp";
import type {
  AreaId,
  InBothLanguages,
  RegionId,
} from "@/content/stations/types";
import type { Position } from "@/lib/geo";

export type MapArea = {
  image: StaticImageData;
  west: number;
  east: number;
  north: number;
  south: number;
};

/**
 * What each map shows, in degrees. Longitude and latitude run evenly across
 * all of them, and all are ten wide and nine high.
 */
export const maps: Record<"iran" | AreaId, MapArea> = {
  iran: {
    image: iran,
    west: 42.12728,
    east: 65.37272,
    north: 41.1775,
    south: 23.5225,
  },
  tehran: {
    image: tehran,
    west: 51.0723,
    east: 51.6477,
    north: 35.93556,
    south: 35.51444,
  },
  mashhad: {
    image: mashhad,
    west: 59.31725,
    east: 59.71875,
    north: 36.49078,
    south: 36.19922,
  },
  isfahan: {
    image: isfahan,
    west: 51.49362,
    east: 51.85638,
    north: 32.79268,
    south: 32.51732,
  },
  karaj: {
    image: karaj,
    west: 50.71948,
    east: 51.14052,
    north: 35.98387,
    south: 35.67613,
  },
  shiraz: {
    image: shiraz,
    west: 52.37064,
    east: 52.63936,
    north: 29.74028,
    south: 29.52972,
  },
  north: {
    image: north,
    west: 48.89171,
    east: 53.92829,
    north: 38.44219,
    south: 34.79781,
  },
  west: {
    image: west,
    west: 42.02753,
    east: 54.37247,
    north: 39.26272,
    south: 30.11128,
  },
  qom: {
    image: qom,
    west: 49.57114,
    east: 52.46886,
    north: 35.83607,
    south: 33.68993,
  },
  east: {
    image: east,
    west: 51.96772,
    east: 61.03228,
    north: 38.02093,
    south: 31.29907,
  },
  south: {
    image: south,
    west: 48.82015,
    east: 62.89185,
    north: 35.25706,
    south: 24.24294,
  },
};

export type Landmark = {
  name: InBothLanguages;
  at: Position;
  /** Where the name stands, if not below: clear of the stations around it. */
  side?: "north" | "east" | "west";
  /** The screens that have no room for it. */
  leaveOut?: "small" | "smallest";
};

/** Names on the maps of the regions, to see where one is. */
export const landmarks: Record<RegionId, Landmark[]> = {
  north: [
    { name: { fa: "رشت", en: "Rasht" }, at: [37.2698, 49.5895] },
    {
      name: { fa: "لاهیجان", en: "Lahijan" },
      at: [37.2061, 50.0029],
      side: "east",
      leaveOut: "smallest",
    },
    {
      name: { fa: "رامسر", en: "Ramsar" },
      at: [36.9192, 50.6624],
      side: "west",
      leaveOut: "small",
    },
    {
      name: { fa: "چالوس", en: "Chalus" },
      at: [36.6506, 51.4224],
      side: "north",
      leaveOut: "smallest",
    },
    {
      name: { fa: "آمل", en: "Amol" },
      at: [36.4709, 52.3571],
      side: "west",
      leaveOut: "small",
    },
    { name: { fa: "ساری", en: "Sari" }, at: [36.5537, 53.0603], side: "north" },
    { name: { fa: "قزوین", en: "Qazvin" }, at: [36.2692, 50.0058] },
    {
      name: { fa: "تهران", en: "Tehran" },
      at: [35.6893, 51.3896],
      leaveOut: "smallest",
    },
    { name: { fa: "دریای خزر", en: "Caspian Sea" }, at: [37.8, 51.9] },
  ],
  west: [
    {
      name: { fa: "تبریز", en: "Tabriz" },
      at: [38.0739, 46.2979],
      leaveOut: "smallest",
    },
    { name: { fa: "ارومیه", en: "Urmia" }, at: [37.5483, 45.0667] },
    {
      name: { fa: "زنجان", en: "Zanjan" },
      at: [36.67, 48.4795],
      side: "north",
    },
    {
      name: { fa: "سنندج", en: "Sanandaj" },
      at: [35.3116, 46.9961],
      side: "north",
      leaveOut: "smallest",
    },
    {
      name: { fa: "همدان", en: "Hamadan" },
      at: [34.7993, 48.5152],
      side: "east",
    },
    {
      name: { fa: "کرمانشاه", en: "Kermanshah" },
      at: [34.3239, 47.0736],
      side: "north",
    },
    { name: { fa: "اراک", en: "Arak" }, at: [34.0863, 49.6894] },
    {
      name: { fa: "خرم‌آباد", en: "Khorramabad" },
      at: [33.4878, 48.3558],
      side: "west",
    },
    {
      name: { fa: "اهواز", en: "Ahvaz" },
      at: [31.3183, 48.6706],
      side: "north",
      leaveOut: "smallest",
    },
    {
      name: { fa: "قزوین", en: "Qazvin" },
      at: [36.2692, 50.0058],
      leaveOut: "smallest",
    },
    {
      name: { fa: "تهران", en: "Tehran" },
      at: [35.6893, 51.3896],
      side: "north",
      leaveOut: "smallest",
    },
  ],
  qom: [
    { name: { fa: "قم", en: "Qom" }, at: [34.64, 50.92], side: "east" },
    { name: { fa: "ساوه", en: "Saveh" }, at: [35.0196, 50.3652] },
    { name: { fa: "پرند", en: "Parand" }, at: [35.4779, 50.9469] },
    { name: { fa: "ورامین", en: "Varamin" }, at: [35.3283, 51.646] },
    { name: { fa: "کاشان", en: "Kashan" }, at: [33.985, 51.41], side: "north" },
  ],
  east: [
    { name: { fa: "سمنان", en: "Semnan" }, at: [35.5774, 53.3951] },
    { name: { fa: "شاهرود", en: "Shahrud" }, at: [36.4195, 54.965] },
    {
      name: { fa: "گرگان", en: "Gorgan" },
      at: [36.8377, 54.4394],
      side: "east",
      leaveOut: "smallest",
    },
    {
      name: { fa: "سبزوار", en: "Sabzevar" },
      at: [36.2134, 57.6809],
      leaveOut: "smallest",
    },
    {
      name: { fa: "نیشابور", en: "Neyshabur" },
      at: [36.2106, 58.7922],
      side: "north",
      leaveOut: "smallest",
    },
    { name: { fa: "مشهد", en: "Mashhad" }, at: [36.2975, 59.6059] },
    { name: { fa: "گناباد", en: "Gonabad" }, at: [34.3528, 58.6832] },
    {
      name: { fa: "بیرجند", en: "Birjand" },
      at: [32.8658, 59.2214],
      side: "east",
    },
  ],
  south: [
    {
      name: { fa: "اصفهان", en: "Isfahan" },
      at: [32.6708, 51.665],
      side: "north",
      leaveOut: "small",
    },
    {
      name: { fa: "شهرضا", en: "Shahreza" },
      at: [32.0116, 51.8652],
      side: "north",
      leaveOut: "smallest",
    },
    { name: { fa: "یزد", en: "Yazd" }, at: [31.9052, 54.3701], side: "north" },
    { name: { fa: "کرمان", en: "Kerman" }, at: [30.2852, 57.0648] },
    { name: { fa: "شیراز", en: "Shiraz" }, at: [29.606, 52.5378] },
    {
      name: { fa: "بوشهر", en: "Bushehr" },
      at: [28.9311, 50.8458],
      leaveOut: "smallest",
    },
    {
      name: { fa: "لامرد", en: "Lamerd" },
      at: [27.3334, 53.1816],
      side: "east",
      leaveOut: "smallest",
    },
    { name: { fa: "کیش", en: "Kish" }, at: [26.55, 53.985], side: "east" },
    {
      name: { fa: "بندرعباس", en: "Bandar Abbas" },
      at: [27.1842, 56.2893],
      side: "north",
      leaveOut: "smallest",
    },
    { name: { fa: "زاهدان", en: "Zahedan" }, at: [29.4963, 60.8629] },
    {
      name: { fa: "خلیج فارس", en: "Persian Gulf" },
      at: [27.35, 50.85],
      leaveOut: "smallest",
    },
  ],
};
