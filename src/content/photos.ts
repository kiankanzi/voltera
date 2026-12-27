import type { StaticImageData } from "next/image";

import besatChargers from "@/assets/photos/besat-chargers.jpg";
import eTaxi from "@/assets/photos/e-taxi-charging.jpg";
import filbandRoad from "@/assets/photos/filband-road.jpg";
import gonabadRoad from "@/assets/photos/gonabad-road.jpg";
import karajLake from "@/assets/photos/karaj-lake.jpg";
import khajuBridge from "@/assets/photos/khaju-bridge.jpg";
import miladTower from "@/assets/photos/milad-tower.jpg";
import pavehRoad from "@/assets/photos/paveh-road.jpg";
import tehranAlborz from "@/assets/photos/tehran-alborz.jpg";
import tehranHomes from "@/assets/photos/tehran-homes.jpg";
import babolsar from "@/assets/photos/babolsar.jpg";
import mashhad from "@/assets/photos/mashhad.jpg";
import naqshEJahan from "@/assets/photos/naqsh-e-jahan.jpg";
import qomRoad from "@/assets/photos/qom-road.jpg";
import quranGate from "@/assets/photos/quran-gate.jpg";
import ramsar from "@/assets/photos/ramsar.jpg";
import rasht from "@/assets/photos/rasht.jpg";
import tabriz from "@/assets/photos/tabriz.jpg";
import yazd from "@/assets/photos/yazd.jpg";
import bandpeyRoad from "@/assets/photos/bandpey-road.jpg";
import mashhadSkyline from "@/assets/photos/mashhad-skyline.jpg";
import mirdamad from "@/assets/photos/mirdamad.jpg";
import shirazDusk from "@/assets/photos/shiraz-dusk.jpg";
import siOSePol from "@/assets/photos/si-o-se-pol.jpg";
import tabrizMountains from "@/assets/photos/tabriz-mountains.jpg";
import yazdWindCatchers from "@/assets/photos/yazd-wind-catchers.jpg";
import type { AreaId, InBothLanguages } from "@/content/stations/types";
import type { TripId } from "@/content/trips";

export type PhotoInfo = {
  src: StaticImageData;
  /** Where it was taken, as far as its photographer says. */
  place: InBothLanguages;
  alt: InBothLanguages;
  /** For photos whose licence asks for it. The README credits all of them. */
  credit?: {
    name: InBothLanguages;
    href: string;
    licence: string;
    licenceHref: string;
  };
};

const mirhosseini = {
  name: {
    fa: "سید جواد میرحسینی، آژانس عکس تهران",
    en: "Seyed Javad Mirhosseini, Tehran Picture Agency",
  },
  licence: "CC BY 4.0",
  licenceHref: "https://creativecommons.org/licenses/by/4.0/",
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
  tehranHomes: {
    src: tehranHomes,
    place: { fa: "دربند، تهران", en: "Darband, Tehran" },
    alt: {
      fa: "خانه‌های دربند در غروب با پنجره‌های روشن و یک دکل برق بالای تپه",
      en: "Homes in Darband at dusk with lit windows and a power line on the hill above",
    },
  },
  filbandRoad: {
    src: filbandRoad,
    place: {
      fa: "جاده فیلبند، مازندران",
      en: "The road to Filband, Mazandaran",
    },
    alt: {
      fa: "پیچ‌های جاده فیلبند از بالا، میان جنگل و مه",
      en: "The hairpin bends of the Filband road from above, between forest and mist",
    },
  },
  besatChargers: {
    src: besatChargers,
    place: {
      fa: "پایانه بعثت تهران، شارژرهای ۲۴۰ کیلوواتی تاکسی‌های برقی",
      en: "Besat Terminal in Tehran, 240 kW for electric taxis",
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
  eTaxi: {
    src: eTaxi,
    place: {
      fa: "پایانه بعثت تهران، ویژه تاکسی‌های برقی",
      en: "Besat Terminal in Tehran, for electric taxis",
    },
    alt: {
      fa: "تاکسی برقی سفید و آبی، در حال شارژ در پایانه بعثت تهران",
      en: "A white and blue electric taxi charging at Besat Terminal in Tehran",
    },
    credit: {
      ...mirhosseini,
      href: "https://commons.wikimedia.org/wiki/File:%D8%A7%DB%8C%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%B4%D8%A7%D8%B1%DA%98_%D8%AE%D9%88%D8%AF%D8%B1%D9%88%D9%87%D8%A7%DB%8C_%D8%A8%D8%B1%D9%82%DB%8C_%D9%BE%D8%A7%DB%8C%D8%A7%D9%86%D9%87_%D8%A8%D8%B9%D8%AB%D8%AA8.jpg",
    },
  },
  pavehRoad: {
    src: pavehRoad,
    place: { fa: "جاده پاوه، کرمانشاه", en: "The road to Paveh, Kermanshah" },
    alt: {
      fa: "جاده‌ای خلوت نزدیک پاوه، میان دامنه‌های سبز زاگرس",
      en: "An open road near Paveh between the green slopes of the Zagros",
    },
  },
  tehranAlborz: {
    src: tehranAlborz,
    place: { fa: "تهران و کوه‌های البرز", en: "Tehran below the Alborz" },
    alt: {
      fa: "برج‌ها و بوستان‌های تهران زیر قله‌های برفی البرز",
      en: "The towers and parks of Tehran below the snowy peaks of the Alborz",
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
  babolsar: {
    src: babolsar,
    place: { fa: "بابلرود، بابلسر", en: "The Babolrud river, Babolsar" },
    alt: {
      fa: "قایق‌های ماهیگیری و پل قوسی روی رودخانه در بابلسر",
      en: "Fishing boats and the arched bridge over the river in Babolsar",
    },
  },
  mashhad: {
    src: mashhad,
    place: {
      fa: "مشهد از تپه‌های اطراف",
      en: "Mashhad from the hills around it",
    },
    alt: {
      fa: "چراغ‌های مشهد در شب، میان دو تپه و پشت جاده‌ای روشن",
      en: "The lights of Mashhad at night between two hills, behind a lit road",
    },
  },
  naqshEJahan: {
    src: naqshEJahan,
    place: {
      fa: "میدان نقش جهان، اصفهان",
      en: "Naqsh-e Jahan Square, Isfahan",
    },
    alt: {
      fa: "میدان نقش جهان در غروب، با گنبد و مناره‌ها و طاق‌های روشن",
      en: "Naqsh-e Jahan Square at dusk, with the dome, the minarets and the lit arcades",
    },
  },
  quranGate: {
    src: quranGate,
    place: { fa: "دروازه قرآن، شیراز", en: "The Quran Gate, Shiraz" },
    alt: {
      fa: "رد نور خودروها کنار دروازه قرآن و چراغ‌های شیراز در شب",
      en: "Light trails of cars by the Quran Gate and the lights of Shiraz at night",
    },
  },
  ramsar: {
    src: ramsar,
    place: { fa: "رامسر و دریای خزر", en: "Ramsar and the Caspian Sea" },
    alt: {
      fa: "رامسر میان کوه‌های جنگلی و ساحل خزر، زیر آسمان ابری",
      en: "Ramsar between forested mountains and the Caspian shore under a cloudy sky",
    },
  },
  rasht: {
    src: rasht,
    place: { fa: "میدان شهرداری، رشت", en: "Municipality Square, Rasht" },
    alt: {
      fa: "ساختمان شهرداری رشت با برج ساعت در شب",
      en: "The town hall of Rasht with its clock tower at night",
    },
  },
  tabriz: {
    src: tabriz,
    place: { fa: "پل کابلی، تبریز", en: "The cable-stayed bridge, Tabriz" },
    alt: {
      fa: "پل کابلی تبریز و رد نور خودروها در شب",
      en: "The cable-stayed bridge of Tabriz and the light trails of cars at night",
    },
  },
  yazd: {
    src: yazd,
    place: { fa: "بافت قدیم یزد", en: "The old town of Yazd" },
    alt: {
      fa: "بادگیرهای بافت قدیم یزد در هوای غروب",
      en: "The wind catchers of the old town of Yazd at dusk",
    },
  },
} satisfies Record<string, PhotoInfo>;

/** The place that a trip leads to, and where in the picture it is. */
export const destinationPhotos: Record<
  TripId,
  PhotoInfo & { focus: [number, number] }
> = {
  isfahan: { ...photos.naqshEJahan, focus: [0.5, 0.53] },
  shiraz: { ...photos.quranGate, focus: [0.62, 0.62] },
  yazd: { ...photos.yazd, focus: [0.4, 0.42] },
  mashhad: { ...photos.mashhad, focus: [0.42, 0.62] },
  rasht: { ...photos.rasht, focus: [0.48, 0.62] },
  ramsar: { ...photos.ramsar, focus: [0.6, 0.5] },
  babolsar: { ...photos.babolsar, focus: [0.45, 0.46] },
  tabriz: { ...photos.tabriz, focus: [0.5, 0.46] },
};

/**
 * One picture for each area of the network that there is a real one of, and
 * where in it is what it shows. `dim`: how dark it has to be behind the words
 * at its top and at its foot.
 */
export const areaPhotos: Partial<
  Record<
    AreaId,
    Pick<PhotoInfo, "src" | "place"> & {
      focus: [number, number];
      dim: [number, number];
      /** Red, green and blue of the darkness. */
      tone: string;
    }
  >
> = {
  isfahan: {
    src: siOSePol,
    place: { fa: "سی‌وسه‌پل، اصفهان", en: "Si-o-se-pol, Isfahan" },
    focus: [0.72, 0.5],
    dim: [0.42, 0.55],
    tone: "12 18 40",
  },
  tehran: {
    src: mirdamad,
    place: { fa: "میرداماد، تهران", en: "Mirdamad, Tehran" },
    focus: [0.48, 0.5],
    dim: [0.55, 0.5],
    tone: "28 15 8",
  },
  north: {
    src: bandpeyRoad,
    place: {
      fa: "جاده بندپی، مازندران",
      en: "The road to Bandpey, Mazandaran",
    },
    focus: [0.3, 0.5],
    dim: [0.66, 0.56],
    tone: "14 24 24",
  },
  south: {
    src: yazdWindCatchers,
    place: { fa: "بادگیرهای یزد", en: "The wind catchers of Yazd" },
    focus: [0.28, 0.6],
    dim: [0.55, 0.6],
    tone: "44 25 15",
  },
  west: {
    src: tabrizMountains,
    place: { fa: "تبریز و کوه‌هایش", en: "Tabriz and its mountains" },
    focus: [0.24, 0.6],
    dim: [0.45, 0.6],
    tone: "8 20 30",
  },
  mashhad: {
    src: mashhadSkyline,
    place: { fa: "مشهد در شب", en: "Mashhad at night" },
    focus: [0.7, 0.6],
    dim: [0.56, 0.5],
    tone: "6 14 26",
  },
  qom: {
    src: qomRoad,
    place: { fa: "جاده‌ای در حاشیه قم", en: "A road at the edge of Qom" },
    focus: [0.5, 0.3],
    dim: [0.42, 0.5],
    tone: "18 16 16",
  },
  karaj: {
    src: karajLake,
    place: { fa: "دریاچه‌ای در کرج", en: "A lake in Karaj" },
    focus: [0.42, 0.42],
    dim: [0.45, 0.55],
    tone: "10 20 24",
  },
  east: {
    src: gonabadRoad,
    place: { fa: "جاده‌ای در گناباد", en: "A road at Gonabad" },
    focus: [0.51, 0.4],
    dim: [0.4, 0.55],
    tone: "22 17 22",
  },
  shiraz: {
    src: shirazDusk,
    place: { fa: "شیراز پس از غروب", en: "Shiraz after sunset" },
    focus: [0.44, 0.6],
    dim: [0.58, 0.5],
    tone: "16 16 32",
  },
};
