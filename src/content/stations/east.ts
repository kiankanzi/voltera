import type { Station } from "@/content/stations/types";

export const east: Station[] = [
  {
    id: "east-maral-setareh-miandasht",
    name: { fa: "مارال ستاره میاندشت", en: "Maral Setareh Miandasht" },
    town: { fa: "میامی", en: "Mayamey" },
    address: {
      fa: "جاده شاهرود–سبزوار، ۳۶ کیلومتر بعد از میامی، کنار کاروانسراهای میاندشت",
      en: "Shahrud–Sabzevar road, 36 km after Mayamey, beside the Miandasht caravanserais",
    },
    at: [36.427383, 56.05393],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 478098,
    sources: ["evtech"],
    checked: "2026-02-18",
  },
  {
    id: "east-sabzevar-transport-office",
    name: {
      fa: "سازمان حمل‌ونقل شهرداری سبزوار",
      en: "Sabzevar Municipal Transport Office",
    },
    town: { fa: "سبزوار", en: "Sabzevar" },
    address: {
      fa: "سبزوار، بلوار کشاورز، نبش خیابان شهید باکری",
      en: "Corner of Shahid Bakeri St, Keshavarz Blvd, Sabzevar",
    },
    at: [36.231495, 57.676364],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 478100,
    sources: ["evtech", "becharkh", "padideh"],
    checked: "2026-02-18",
  },
  {
    id: "east-sabzevar-terminal",
    name: { fa: "پایانه مسافربری سبزوار", en: "Sabzevar coach terminal" },
    town: { fa: "سبزوار", en: "Sabzevar" },
    address: {
      fa: "سبزوار، کمربندی، کنار پایانه مسافربری",
      en: "Beside the coach terminal, bypass, Sabzevar",
    },
    at: [36.203152, 57.654032],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 478099,
    sources: ["evtech", "becharkh", "osm"],
    checked: "2026-02-18",
  },
  {
    id: "east-maral-setareh-zafaraniyeh",
    name: { fa: "مارال ستاره زعفرانیه", en: "Maral Setareh Zafaraniyeh" },
    town: { fa: "نیشابور", en: "Neyshabur" },
    address: {
      fa: "جاده سبزوار–نیشابور، نزدیک روستای زعفرانیه",
      en: "Sabzevar–Neyshabur road, near Zafaraniyeh",
    },
    at: [36.17024, 58.076795],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    openChargeMap: 478102,
    sources: ["evtech"],
    checked: "2026-02-18",
  },
  {
    id: "east-iran-khodro-khosravani",
    name: {
      fa: "ایران‌خودرو خسروانی (کد ۳۴۱۸)",
      en: "Iran Khodro Khosravani (3418)",
    },
    town: { fa: "سمنان", en: "Semnan" },
    address: {
      fa: "سمنان، بلوار علویان، خیابان سلام",
      en: "Salam St, Alavian Blvd, Semnan",
    },
    at: [35.548936, 53.336621],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    condition: "fault",
    openChargeMap: 480776,
    sources: [],
    checked: "2026-04-02",
    note: {
      fa: "شهریور ۱۴۰۵ یک راننده در بچرخ نوشت که ایستگاه سمنان مدت‌هاست خراب است.",
      en: "In September 2026 a driver wrote on Becharkh that the Semnan station had been broken for a long time.",
    },
  },
  {
    id: "east-kerman-motor-rezaei",
    name: {
      fa: "کرمان موتور رضایی (کد ۲۴۰۳)",
      en: "Kerman Motor Rezaei (2403)",
    },
    town: { fa: "شاهرود", en: "Shahrud" },
    address: {
      fa: "شاهرود، میدان هفتم تیر، ابتدای جاده کارخانه قند",
      en: "Start of the sugar factory road, Haftom-e Tir Square, Shahrud",
    },
    at: [36.392397, 54.944715],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 2],
      ["ccs2", 30, 2],
    ],
    openChargeMap: 478097,
    sources: ["evtech", "becharkh", "padideh"],
    checked: "2026-02-18",
  },
  {
    id: "east-kerman-motor-nouri",
    name: { fa: "کرمان موتور نوری (کد ۲۰۰۹)", en: "Kerman Motor Nouri (2009)" },
    town: { fa: "گناباد", en: "Gonabad" },
    address: {
      fa: "گناباد، بلوار امام رضا، نرسیده به میدان پدافند",
      en: "Emam Reza Blvd, before Padafand Square, Gonabad",
    },
    at: [34.377247, 58.684122],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 2],
      ["ccs2", 30, 2],
    ],
    openChargeMap: 478172,
    sources: ["evtech", "becharkh"],
    checked: "2026-02-18",
  },
  {
    id: "east-hedayat-khodro",
    name: { fa: "هدایت خودرو", en: "Hedayat Khodro" },
    town: { fa: "بیرجند", en: "Birjand" },
    address: {
      fa: "بیرجند، خیابان خلیج فارس",
      en: "Khalij-e Fars St, Birjand",
    },
    at: [32.867619, 59.246948],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
    openChargeMap: 478171,
    sources: [],
    checked: "2026-02-18",
  },
];
