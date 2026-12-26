import type { Station } from "@/content/stations/types";

export const south: Station[] = [
  {
    id: "south-kerman-motor-dehghan",
    name: {
      fa: "کرمان موتور دهقان (کد ۲۶۱۸)",
      en: "Kerman Motor Dehghan (2618)",
    },
    town: { fa: "لامرد", en: "Lamerd" },
    address: {
      fa: "لامرد، میدان مادر",
      en: "Madar Square, Lamerd",
    },
    at: [27.339262, 53.192272],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 1],
      ["ccs2", 120, 1],
    ],
    openChargeMap: 478170,
    sources: ["evtech", "becharkh"],
    checked: "2026-02-18",
  },
  {
    id: "south-maral-setareh-shahreza",
    name: { fa: "مارال ستاره شهرضا", en: "Maral Setareh Shahreza" },
    town: { fa: "شهرضا", en: "Shahreza" },
    address: {
      fa: "جاده اصفهان–شیراز، ۲۲ کیلومتر بعد از شهرضا، نزدیک مقصودبیک",
      en: "Isfahan–Shiraz road, 22 km after Shahreza, near Maqsudbeyk",
    },
    at: [31.844928, 51.983451],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 477303,
    sources: ["evtech"],
    checked: "2026-02-18",
  },
  {
    id: "south-arg-e-jadid-hotel",
    name: { fa: "هتل ارگ جدید", en: "Arg-e Jadid Hotel" },
    town: { fa: "یزد", en: "Yazd" },
    address: {
      fa: "یزد، بزرگراه آیت‌الله هاشمی رفسنجانی، نزدیک میدان ایران، هتل ارگ جدید",
      en: "Arg-e Jadid Hotel, near Iran Square, Hashemi Rafsanjani Hwy, Yazd",
    },
    at: [31.817752, 54.350578],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 478112,
    sources: [],
    checked: "2026-02-18",
  },
  {
    id: "south-shoura-park-kerman",
    name: { fa: "پارک شورا", en: "Shoura Park" },
    town: { fa: "کرمان", en: "Kerman" },
    address: {
      fa: "کرمان، بلوار پلیس، نزدیک خیابان ابوحامد، پارک شورا",
      en: "Shoura Park, Police Blvd, near Abouhamed St, Kerman",
    },
    at: [30.298214, 57.072794],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 2],
      ["ccs2", 60, 2],
    ],
    openChargeMap: 478113,
    sources: [],
    checked: "2026-02-17",
  },
  {
    id: "south-iran-khodro-rafieian",
    name: {
      fa: "ایران‌خودرو رفیعیان (کد ۳۷۸۲)",
      en: "Iran Khodro Rafieian (3782)",
    },
    town: { fa: "بروجن", en: "Borujen" },
    address: {
      fa: "بروجن، بلوار امام رضا",
      en: "Emam Reza Blvd, Borujen",
    },
    at: [31.975894, 51.309831],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478167,
    sources: [],
    checked: "2026-02-18",
  },
  {
    id: "south-iran-khodro-jalili",
    name: {
      fa: "ایران‌خودرو جلیلی (کد ۴۰۰۲)",
      en: "Iran Khodro Jalili (4002)",
    },
    town: { fa: "یزد", en: "Yazd" },
    address: {
      fa: "شاهدیه، بزرگراه فقیه خراسانی، خیابان شهیدان سلطانی، خیابان صنعتگری",
      en: "Sanatgari St, Shahidan-e Soltani St, Faqih Khorasani Hwy, Shahediyeh, near Yazd",
    },
    at: [31.944601, 54.307583],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478233,
    sources: [],
    checked: "2026-02-17",
  },
  {
    id: "south-bahman-motor-maleki",
    name: { fa: "بهمن موتور ملکی (کد ۱۸۴۴)", en: "Bahman Motor Maleki (1844)" },
    town: { fa: "کرمان", en: "Kerman" },
    address: {
      fa: "کرمان، بلوار سرباز، سرباز ۳۶، بین عرب‌پور و ۳ شرقی",
      en: "Sarbaz 36, between Arabpour St and 3rd East St, Sarbaz Blvd, Kerman",
    },
    at: [30.276306, 57.108215],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478234,
    sources: [],
    checked: "2026-02-17",
  },
  {
    id: "south-bahman-motor-ghanbarpour",
    name: {
      fa: "بهمن موتور قنبرپور (کد ۱۷۱۵)",
      en: "Bahman Motor Ghanbarpour (1715)",
    },
    town: { fa: "بوشهر", en: "Bushehr" },
    address: {
      fa: "بوشهر، بلوار سپهبد قرنی",
      en: "Sepahbod Qarani Blvd, Bushehr",
    },
    at: [28.927688, 50.88889],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478169,
    sources: [],
    checked: "2026-02-18",
  },
  {
    id: "south-parsian-safaiyeh-hotel",
    name: { fa: "هتل پارسیان صفائیه", en: "Parsian Safaiyeh Hotel" },
    town: { fa: "یزد", en: "Yazd" },
    address: {
      fa: "یزد، صفائیه، خیابان تیمسار فلاحی، هتل پارسیان صفائیه",
      en: "Parsian Safaiyeh Hotel, Timsar Fallahi St, Safaiyeh, Yazd",
    },
    at: [31.839923, 54.378111],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
    openChargeMap: 478449,
    sources: [],
    checked: "2026-02-19",
  },
];
