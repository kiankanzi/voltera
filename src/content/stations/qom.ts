import type { Station } from "@/content/stations/types";

export const qom: Station[] = [
  {
    id: "qom-maral-setareh-mahtab",
    name: { fa: "مارال ستاره مهتاب", en: "Maral Setareh Mahtab" },
    address: {
      fa: "آزادراه خلیج فارس (تهران–قم)، مجتمع حوض سلطان، ۴۰ کیلومتر مانده به قم",
      en: "Howz-e Soltan service area, Persian Gulf Freeway (Tehran–Qom), 40 km before Qom",
    },
    at: [35.006899, 50.8537],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 478096,
    sources: ["evtech", "osm"],
    checked: "2026-02-18",
  },
  {
    id: "qom-mehr-o-mah",
    name: { fa: "مجتمع مهر و ماه", en: "Mehr-o-Mah service area" },
    address: {
      fa: "آزادراه خلیج فارس (تهران–قم)، مجتمع خدماتی رفاهی مهر و ماه، کنار جایگاه سوخت، ۱۱ کیلومتری قم",
      en: "Beside the petrol station, Mehr-o-Mah service area, Persian Gulf Freeway (Tehran–Qom), 11 km from Qom",
    },
    at: [34.741284, 50.866935],
    operator: "mapna",
    plugs: [
      ["ccs2", 60, 1],
      ["dc", 60, 1],
    ],
    openChargeMap: 477300,
    sources: ["evtech"],
    checked: "2026-02-18",
  },
  {
    id: "qom-maral-setareh-qom",
    name: { fa: "مارال ستاره قم", en: "Maral Setareh Qom" },
    address: {
      fa: "کیلومتر ۳۰ آزادراه امیرکبیر (قم–کاشان)، مجتمع خدماتی رفاهی مارال ستاره",
      en: "Maral Setareh service area, km 30 Amir Kabir Freeway (Qom–Kashan)",
    },
    at: [34.458551, 51.089778],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 472761,
    sources: ["becharkh", "osm"],
    checked: "2026-02-18",
  },
  {
    id: "qom-alavi-park",
    name: { fa: "بوستان علوی", en: "Alavi Park" },
    town: { fa: "قم", en: "Qom" },
    address: {
      fa: "قم، ورودی شهر، بوستان علوی، کنار جایگاه سی‌ان‌جی شهرداری",
      en: "Alavi Park, beside the municipal CNG station at the city entrance, Qom",
    },
    at: [34.586676, 50.8139],
    approximate: true,
    operator: null,
    plugs: [
      ["gbt-dc", 60, null],
      ["ccs2", 60, null],
    ],
    hours: "always",
    sources: ["imna-1022117", "khabaronline-2309473", "yjc-9154330"],
    checked: "2026-12-01",
  },
  {
    id: "qom-72-tan-square",
    name: { fa: "میدان ۷۲ تن", en: "72 Tan Square" },
    town: { fa: "قم", en: "Qom" },
    address: {
      fa: "قم، ورودی شهر، میدان ۷۲ تن",
      en: "72 Tan Square, at the city entrance, Qom",
    },
    at: [34.675977, 50.89194],
    approximate: true,
    operator: null,
    plugs: [
      ["gbt-dc", 60, null],
      ["ccs2", 60, null],
    ],
    hours: "always",
    sources: ["imna-1022117", "khabaronline-2309473", "yjc-9154330"],
    checked: "2026-12-01",
  },
  {
    id: "qom-iran-emdad-ghadir",
    name: { fa: "امدادخودرو ایران، غدیر", en: "Emdad Khodro Iran, Ghadir" },
    town: { fa: "پرند", en: "Parand" },
    address: {
      fa: "آزادراه غدیر، مجتمع خدمات رفاهی کنار عوارضی قطعه ۲، ۱۶ کیلومتری پرند",
      en: "Service area at the section 2 toll station, Ghadir Freeway, 16 km from Parand",
    },
    at: [35.52555, 50.77774],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478201,
    sources: ["mvm"],
    checked: "2026-02-18",
  },
  {
    id: "qom-emdad-khodro-haram",
    name: {
      fa: "امدادخودرو ایران، حرم تا حرم",
      en: "Emdad Khodro Iran, Haram ta Haram",
    },
    address: {
      fa: "آزادراه حرم تا حرم (قم–گرمسار)، کنار عوارضی و پلیس‌راه، ۳۷ کیلومتری قم",
      en: "Toll and police station, Haram ta Haram Freeway (Qom–Garmsar), 37 km from Qom",
    },
    at: [34.862387, 51.181843],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478222,
    sources: [],
    checked: "2026-02-18",
  },
  {
    id: "qom-kerman-motor-akhundi",
    name: {
      fa: "کرمان موتور آخوندی (کد ۲۸۰۳)",
      en: "Kerman Motor Akhundi (2803)",
    },
    town: { fa: "قم", en: "Qom" },
    address: {
      fa: "قم، بلوار امام رضا، جنب جایگاه سی‌ان‌جی کوثر",
      en: "Beside the Kowsar CNG station, Emam Reza Blvd, Qom",
    },
    at: [34.627896, 50.850542],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478232,
    sources: ["evtech", "becharkh", "padideh"],
    checked: "2026-02-23",
  },
  {
    id: "qom-ronak",
    name: { fa: "مجتمع روناک", en: "Ronak service area" },
    address: {
      fa: "کیلومتر ۵ آزادراه امیرکبیر (کاشان–قم)، نزدیک راوند، مجتمع خدماتی رفاهی روناک",
      en: "Ronak service area, km 5 Amir Kabir Freeway (Kashan–Qom), near Ravand",
    },
    at: [34.00013, 51.332284],
    approximate: true,
    operator: null,
    plugs: [["dc", null, 4]],
    sources: ["javan-1356489", "weplug"],
    note: {
      fa: "نخستین جایگاه شارژ سریع منطقه کاشان، با چهار دستگاه.",
      en: "The first fast-charging station of the Kashan area, with four units.",
    },
  },
];
