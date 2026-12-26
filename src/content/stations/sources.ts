import type { InBothLanguages } from "@/content/stations/types";

/**
 * Where the stations were looked up, apart from Open Charge Map. `osm` stands
 * for the station's own entry on OpenStreetMap, whose link is made from the
 * position.
 */
export const sources = {
  osm: { name: { fa: "اوپن‌استریت‌مپ", en: "OpenStreetMap" }, href: null },
  evtech: {
    name: { fa: "ایویتک", en: "EV Tech" },
    href: "https://evtech.ir/mag/electric-vehicle-charging-station/",
  },
  becharkh: {
    name: { fa: "بچرخ", en: "Becharkh" },
    href: "https://becharkh.com/forum/car/آدرس-همه-ایستگاه-های-شارژ-خودرو-برقی-در-ایران/lgjRKDfySM",
  },
  padideh: {
    name: { fa: "پدیده خودرو", en: "Padideh Khodro" },
    href: "https://padidehkhodro.com/خودروی-برقی-و-میزان-پیمایش/",
  },
  caramid: {
    name: { fa: "کارآمید", en: "Caramid" },
    href: "https://caramid.ir/charge-points/",
  },
  kian: {
    name: { fa: "کیان باتری", en: "Kian Battery" },
    href: "https://www.kianbattery.com/ایستگاه-های-شارژ-خودروهای-برقی/",
  },
  "khaneye-isfahan": {
    name: { fa: "خانه خودرو", en: "Khane-ye Khodro" },
    href: "https://khaneyekhodro.com/electric-vehicle-charging-stations-in-isfahan/",
  },
  "khaneye-karaj": {
    name: { fa: "خانه خودرو", en: "Khane-ye Khodro" },
    href: "https://khaneyekhodro.com/electric-vehicle-charging-stations-in-karaj/",
  },
  "khaneye-fars": {
    name: { fa: "خانه خودرو", en: "Khane-ye Khodro" },
    href: "https://khaneyekhodro.com/fars-electric-vehicle-charging-station/",
  },
  andishe: {
    name: { fa: "اندیشه معاصر", en: "Andishe Moaser" },
    href: "https://andishemoaser.ir/ایستگاههای-شارژ-خودروهای-برقی-در-تهر/",
  },
  mvm: {
    name: { fa: "ام‌وی‌ام", en: "MVM" },
    href: "https://mvmchery.com/ev-charging-stations/",
  },
  shahrara: {
    name: { fa: "شهرآرانیوز", en: "Shahrara News" },
    href: "https://shahraranews.ir/fa/news/441698/",
  },
  gadgetnews: {
    name: { fa: "گجت‌نیوز", en: "Gadget News" },
    href: "https://gadgetnews.net/1133057/mashhad-electric-car-charging-station/",
  },
  baravard: {
    name: { fa: "برآورد", en: "Baravard" },
    href: "https://baravard.com/news/90670/",
  },
  biotehran: {
    name: { fa: "بیوتهران", en: "BioTehran" },
    href: "https://biotehran.ir/charging-stations/",
  },
  digiato: {
    name: { fa: "دیجیاتو", en: "Digiato" },
    href: "https://digiato.com/article/2023/02/13/mapna-electric-charger-babolsar",
  },
  "mapna-2992": {
    name: { fa: "مپنا", en: "MAPNA" },
    href: "https://www.mapnaec.com/2992/",
  },
  "mapna-18472": {
    name: { fa: "مپنا", en: "MAPNA" },
    href: "https://www.mapnaec.com/18472/",
  },
  "mehr-6251588": {
    name: { fa: "خبرگزاری مهر", en: "Mehr News" },
    href: "https://www.mehrnews.com/news/6251588/",
  },
  "imna-749294": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/749294/",
  },
  "imna-951649": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/951649/",
  },
  "imna-988478": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/988478/",
  },
  "imna-1021583": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/1021583/",
  },
  "imna-1022911": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/1022911/",
  },
} satisfies Record<string, { name: InBothLanguages; href: string | null }>;

export type SourceId = keyof typeof sources;
