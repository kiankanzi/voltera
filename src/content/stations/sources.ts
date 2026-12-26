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
  "khaneye-west-azerbaijan": {
    name: { fa: "خانه خودرو", en: "Khane-ye Khodro" },
    href: "https://khaneyekhodro.com/west-azerbaijan-electric-vehicle-charging-station/",
  },
  "khaneye-khorramabad": {
    name: { fa: "خانه خودرو", en: "Khane-ye Khodro" },
    href: "https://khaneyekhodro.com/khoramabad-electric-vehicle-charging-station/",
  },
  pishraaneh: {
    name: { fa: "پیشرانه", en: "Pishraaneh" },
    href: "https://pishraaneh.com/29326/همه-ایستگاه-های-شارژ-خودرو-برقی-ایران/",
  },
  andishe: {
    name: { fa: "اندیشه معاصر", en: "Andishe Moaser" },
    href: "https://andishemoaser.ir/ایستگاههای-شارژ-خودروهای-برقی-در-تهر/",
  },
  mvm: {
    name: { fa: "ام‌وی‌ام", en: "MVM" },
    href: "https://mvmchery.com/ev-charging-stations/",
  },
  weplug: {
    name: { fa: "وپلاگ", en: "WePlug" },
    href: "https://weplug.net/charging-stations-directory/",
  },
  jaygahdaran: {
    name: { fa: "اخبار جایگاه‌داران", en: "Akhbar-e Jaygahdaran" },
    href: "https://akhbarejaygahdaran.ir/گامی-بلند-به-سوی-حمل%E2%80%8Cونقل-سبز/",
  },
  avayeeghtesad: {
    name: { fa: "آوای اقتصاد", en: "Avaye Eghtesad" },
    href: "https://avayeeghtesad.ir/1405/06/01/نخستین-ایستگاه-شارژ-خودروهای-برقی-غرب/",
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
  "xvgo-4387": {
    name: { fa: "ایکس‌ویژن", en: "XV Go" },
    href: "https://www.xvgo.ir/b/4387/",
  },
  "xvgo-4829": {
    name: { fa: "ایکس‌ویژن", en: "XV Go" },
    href: "https://www.xvgo.ir/b/4829/",
  },
  "xvgo-5476": {
    name: { fa: "ایکس‌ویژن", en: "XV Go" },
    href: "https://www.xvgo.ir/b/5476/",
  },
  "kermanmotor-20173": {
    name: { fa: "کرمان موتور", en: "Kerman Motor" },
    href: "https://kermanmotor.com/news/20173",
  },
  "mehr-6251588": {
    name: { fa: "خبرگزاری مهر", en: "Mehr News" },
    href: "https://www.mehrnews.com/news/6251588/",
  },
  "mehr-6759763": {
    name: { fa: "خبرگزاری مهر", en: "Mehr News" },
    href: "https://www.mehrnews.com/news/6759763/",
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
  "imna-1022117": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/1022117/",
  },
  "imna-1022911": {
    name: { fa: "ایمنا", en: "IMNA" },
    href: "https://www.imna.ir/news/1022911/",
  },
  "khabaronline-2309473": {
    name: { fa: "خبرآنلاین", en: "Khabar Online" },
    href: "https://www.khabaronline.ir/news/2309473/",
  },
  "yjc-9154330": {
    name: { fa: "باشگاه خبرنگاران جوان", en: "Young Journalists Club" },
    href: "https://www.yjc.ir/fa/news/9154330/",
  },
  "javan-1356489": {
    name: { fa: "روزنامه جوان", en: "Javan" },
    href: "https://www.javanonline.ir/fa/news/1356489/",
  },
  "irib-5979983": {
    name: { fa: "خبرگزاری صداوسیما", en: "IRIB News" },
    href: "https://www.irib-news.ir/fa/news/5979983/",
  },
  "irib-5936635": {
    name: { fa: "خبرگزاری صداوسیما", en: "IRIB News" },
    href: "https://www.irib-news.ir/fa/news/5936635/",
  },
  "borna-2421373": {
    name: { fa: "خبرگزاری برنا", en: "Borna News" },
    href: "https://borna.news/fa/news/2421373/",
  },
  "asriran-1197746": {
    name: { fa: "عصر ایران", en: "Asr Iran" },
    href: "https://www.asriran.com/fa/news/1197746/",
  },
  "fardayekerman-52975": {
    name: { fa: "فردای کرمان", en: "Farda-ye Kerman" },
    href: "https://fardayekerman.ir/news/52975",
  },
} satisfies Record<string, { name: InBothLanguages; href: string | null }>;

export type SourceId = keyof typeof sources;
