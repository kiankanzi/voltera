import type { StaticImageData } from "next/image";

import besatChargers from "@/assets/photos/besat-chargers.jpg";
import desertRoad from "@/assets/photos/desert-road.jpg";
import eTaxi from "@/assets/photos/e-taxi-charging.jpg";
import firuzkuhRoad from "@/assets/photos/firuzkuh-road.jpg";
import khajuBridge from "@/assets/photos/khaju-bridge.jpg";
import miladTower from "@/assets/photos/milad-tower.jpg";
import tehranExpressway from "@/assets/photos/tehran-expressway.jpg";
import tehranLights from "@/assets/photos/tehran-lights.jpg";
import tehranNight from "@/assets/photos/tehran-night.jpg";
import freeway from "@/assets/photos/tehran-qom-freeway.jpg";
import type { InBothLanguages } from "@/content/stations/types";

export type PhotoInfo = {
  src: StaticImageData;
  /** Where it was taken, as far as its photographer says. */
  place: InBothLanguages;
  alt: InBothLanguages;
  /** For photos whose licence asks for it. The README credits all of them. */
  credit?: { name: InBothLanguages; licence: string; href: string };
};

const mirhosseini = {
  name: { fa: "سید جواد میرحسینی", en: "Seyed Javad Mirhosseini" },
  licence: "CC BY 4.0",
};

/** All photos were taken in Iran. None is mirrored or put together. */
export const photos = {
  miladTower: {
    src: miladTower,
    place: { fa: "برج میلاد، تهران", en: "Milad Tower, Tehran" },
    alt: {
      fa: "برج میلاد در شب، بالای بزرگراهی در تهران با رد نور خودروها",
      en: "Milad Tower at night above a Tehran expressway with the light trails of cars",
    },
  },
  tehranExpressway: {
    src: tehranExpressway,
    place: { fa: "بزرگراهی در تهران", en: "An expressway in Tehran" },
    alt: {
      fa: "خودروها در پیچ یک بزرگراه تهران، میان درختان پاییزی",
      en: "Cars on the bend of a Tehran expressway between autumn trees",
    },
  },
  besatChargers: {
    src: besatChargers,
    place: {
      fa: "پایانه بعثت تهران، ویژه تاکسی‌های برقی",
      en: "Besat Terminal in Tehran, for electric taxis",
    },
    alt: {
      fa: "ردیف شارژرهای سریع و تاکسی‌های برقی در پایانه بعثت",
      en: "A row of fast chargers and electric taxis at Besat Terminal",
    },
    credit: {
      ...mirhosseini,
      href: "https://commons.wikimedia.org/wiki/File:%D8%A7%DB%8C%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%B4%D8%A7%D8%B1%DA%98_%D8%AE%D9%88%D8%AF%D8%B1%D9%88%D9%87%D8%A7%DB%8C_%D8%A8%D8%B1%D9%82%DB%8C_%D9%BE%D8%A7%DB%8C%D8%A7%D9%86%D9%87_%D8%A8%D8%B9%D8%AB%D8%AA3.jpg",
    },
  },
  tehranNight: {
    src: tehranNight,
    place: { fa: "تهران در شب", en: "Tehran at night" },
    alt: {
      fa: "برجی مسکونی با پنجره‌های روشن در تهران و برج میلاد در دوردست",
      en: "A tower block with lit windows in Tehran and Milad Tower far behind it",
    },
  },
  freeway: {
    src: freeway,
    place: {
      fa: "آزادراه خلیج فارس، تهران–قم",
      en: "Persian Gulf Freeway, Tehran–Qom",
    },
    alt: {
      fa: "آزادراه تهران–قم پس از غروب، با ردیف چراغ‌هایی که تا افق پیچ می‌خورند",
      en: "The Tehran–Qom freeway after sunset, its lamps winding away to the horizon",
    },
    credit: {
      name: { fa: "Mahdi Kalhor", en: "Mahdi Kalhor" },
      licence: "CC BY 3.0",
      href: "https://commons.wikimedia.org/wiki/File:Luminous_snake,_Qum-Tehran_Exp_%D9%85%D8%A7%D8%B1%D8%AE%D9%88%D8%B4_%D8%AE%D8%B7_%D9%88%D8%AE%D8%A7%D9%84%D8%8C_%D8%A7%D8%AA%D9%88%D8%A8%D8%A7%D9%86_%D8%AE%D9%84%DB%8C%D8%AC_%D9%81%D8%A7%D8%B1%D8%B3%D8%8C_%D8%A8%D8%B2%D8%B1%DA%AF%D8%B1%D8%A7%D9%87_%D9%82%D9%85-%D8%AA%D9%87%D8%B1%D8%A7%D9%86_-_panoramio.jpg",
    },
  },
  desertRoad: {
    src: desertRoad,
    place: { fa: "جاده‌ای بیابانی در ایران", en: "A desert road in Iran" },
    alt: {
      fa: "جاده‌ای که در غروب از دل بیابان به سوی کوه‌ها می‌رود",
      en: "A road through the desert towards the mountains at dusk",
    },
  },
  tehranLights: {
    src: tehranLights,
    place: { fa: "تهران در شب", en: "Tehran at night" },
    alt: {
      fa: "بزرگراهی زیرگذر در تهران هنگام شب، میان ساختمان‌ها و تابلوهای روشن",
      en: "A sunken expressway in Tehran at night between buildings and lit shop signs",
    },
  },
  eTaxi: {
    src: eTaxi,
    place: { fa: "پایانه بعثت، تهران", en: "Besat Terminal, Tehran" },
    alt: {
      fa: "تاکسی برقی سفید و آبی، در حال شارژ در پایانه بعثت تهران",
      en: "A white and blue electric taxi charging at Besat Terminal in Tehran",
    },
    credit: {
      ...mirhosseini,
      href: "https://commons.wikimedia.org/wiki/File:%D8%A7%DB%8C%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%B4%D8%A7%D8%B1%DA%98_%D8%AE%D9%88%D8%AF%D8%B1%D9%88%D9%87%D8%A7%DB%8C_%D8%A8%D8%B1%D9%82%DB%8C_%D9%BE%D8%A7%DB%8C%D8%A7%D9%86%D9%87_%D8%A8%D8%B9%D8%AB%D8%AA8.jpg",
    },
  },
  firuzkuhRoad: {
    src: firuzkuhRoad,
    place: { fa: "جاده فیروزکوه", en: "The road near Firuzkuh" },
    alt: {
      fa: "خودرویی سفید در جاده فیروزکوه، رو به کوه‌های آفتاب‌خورده",
      en: "A white car on the road near Firuzkuh, heading for sunlit mountains",
    },
  },
  khajuBridge: {
    src: khajuBridge,
    place: { fa: "پل خواجو، اصفهان", en: "Khaju Bridge, Isfahan" },
    alt: {
      fa: "پل خواجوی اصفهان با طاق‌های روشن زیر آسمان شب",
      en: "Khaju Bridge in Isfahan, its arches lit under the night sky",
    },
  },
} satisfies Record<string, PhotoInfo>;
