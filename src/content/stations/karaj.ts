import type { Station } from "@/content/stations/types";

export const karaj: Station[] = [
  {
    id: "karaj-kiamall",
    name: { fa: "هایپرمی کیامال", en: "HyperMe Kiamall" },
    address: {
      fa: "گوهردشت (رجایی‌شهر)، بلوار مؤذن، خیابان پیروزی شمالی، پارکینگ طبقاتی کیامال",
      en: "Kiamall multi-storey car park, North Piroozi St, Moazzen Blvd, Gohardasht (Rajaei Shahr)",
    },
    at: [35.873145, 50.974489],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 1],
      ["ccs2", 120, 1],
    ],
    hours: [8, 24],
    openChargeMap: 478230,
    sources: ["evtech", "caramid", "khaneye-karaj"],
    checked: "2026-02-17",
  },
  {
    id: "karaj-mapna-boulevard",
    name: { fa: "بلوار مپنا", en: "MAPNA Boulevard" },
    address: {
      fa: "فردیس، بلوار سپهبد قاسم سلیمانی، بلوار مپنا",
      en: "MAPNA Blvd, Sepahbod Qasem Soleimani Blvd, Fardis",
    },
    at: [35.737986, 50.998756],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 3],
      ["ccs2", 120, 1],
    ],
    hours: "always",
    openChargeMap: 470966,
    sources: ["becharkh", "padideh", "kian", "caramid", "khaneye-karaj"],
    checked: "2026-02-17",
    note: {
      fa: "در شهر فردیس، چسبیده به کرج.",
      en: "In Fardis, right next to Karaj.",
    },
  },
  {
    id: "karaj-mammut",
    name: { fa: "ماموت", en: "Mammut" },
    address: {
      fa: "ساوجبلاغ، بخش چندار، بلوار امام رضا، بلوار شورا، شهرک صنعتی ماموت",
      en: "Mammut Industrial Park, Shoura Blvd, Emam Reza Blvd, Chendar, Savojbolagh",
    },
    at: [35.921918, 50.783041],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 2],
      ["ccs2", 120, 2],
    ],
    hours: "always",
    openChargeMap: 478223,
    sources: ["evtech", "caramid", "khaneye-karaj"],
    checked: "2026-02-18",
    note: {
      fa: "بیرون از شهر، کنار آزادراه کرج–قزوین، در شهرستان ساوجبلاغ.",
      en: "Outside the city, beside the Karaj–Qazvin Freeway in Savojbolagh County.",
    },
  },
  {
    id: "karaj-mehrad-mall",
    name: { fa: "مهراد مال", en: "Mehrad Mall" },
    address: {
      fa: "عظیمیه، بلوار شریعتی، نزدیک خیابان نیک‌نژادی، پارکینگ P1",
      en: "Car park P1, Shariati Blvd, near Niknejadi St, Azimiyeh",
    },
    at: [35.835142, 51.013743],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 2],
      ["ccs2", 30, 2],
    ],
    openChargeMap: 478229,
    sources: ["caramid", "khaneye-karaj"],
    checked: "2026-02-17",
  },
  {
    id: "karaj-bahman-motor-torabi",
    name: {
      fa: "بهمن موتور ترابی (کد ۱۰۵۱)",
      en: "Bahman Motor Torabi (1051)",
    },
    address: {
      fa: "خیابان شهید بهشتی، میان‌جاده، ضلع جنوبی",
      en: "South side, Mian Jaddeh, Shahid Beheshti St",
    },
    at: [35.834486, 50.949474],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478231,
    sources: ["mvm"],
    checked: "2026-02-17",
  },
  {
    id: "karaj-orkideh-restaurant",
    name: { fa: "رستوران ارکیده", en: "Orkideh Restaurant" },
    address: {
      fa: "جاده چالوس، کیلومتر ۱۲",
      en: "Km 12, Chalus Road",
    },
    at: [35.90668, 51.04312],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
    openChargeMap: 478469,
    sources: ["weplug"],
    checked: "2026-02-19",
  },
];
