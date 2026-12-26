import type { Station } from "@/content/stations/types";

export const mashhad: Station[] = [
  {
    id: "mashhad-azadi-car-park",
    name: { fa: "پارکینگ آزادی", en: "Azadi car park" },
    address: {
      fa: "بلوار وکیل‌آباد، کنار پارک ملت و پایانه آزادی، پارکینگ زیرسطحی آزادی، طبقه منفی یک",
      en: "Level −1, Azadi underground car park, beside Mellat Park and Azadi Terminal, Vakilabad Blvd",
    },
    at: [36.317269, 59.535533],
    operator: "mashhad",
    plugs: [["dc", 120, 2]],
  },
  {
    id: "mashhad-parastar-car-park",
    name: { fa: "پارکینگ پرستار", en: "Parastar car park" },
    address: {
      fa: "بلوار احمدآباد، نبش پرستار ۳، پارکینگ طبقاتی پرستار",
      en: "Parastar multi-storey car park, corner of Parastar 3, Ahmadabad Blvd",
    },
    at: [36.292178, 59.580207],
    operator: "mashhad",
    plugs: [["dc", 120, 2]],
  },
  {
    id: "mashhad-khosravi-car-park",
    name: { fa: "پارکینگ خسروی", en: "Khosravi car park" },
    address: {
      fa: "خیابان آخوند خراسانی، آخوند خراسانی ۴، پارکینگ طبقاتی خسروی، طبقه همکف",
      en: "Ground floor, Khosravi multi-storey car park, Akhund Khorasani 4, Akhund Khorasani St",
    },
    at: [36.289956, 59.606603],
    operator: "mashhad",
    plugs: [["dc", 120, 2]],
  },
  {
    id: "mashhad-akef",
    name: { fa: "عاکف", en: "Akef" },
    address: {
      fa: "بزرگراه پیامبر اعظم، روبه‌روی پیامبر اعظم ۷۹، مجموعه خدماتی عاکف",
      en: "Akef service complex, opposite Payambar-e Azam 79, Payambar-e Azam Hwy",
    },
    at: [36.392703, 59.502326],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 1],
      ["ccs2", 120, 1],
    ],
    hours: "always",
  },
  {
    id: "mashhad-imam-reza-terminal",
    name: { fa: "پایانه امام رضا (ع)", en: "Imam Reza Terminal" },
    address: {
      fa: "بزرگراه شهید سلیمانی، پایانه مسافربری امام رضا (ع)",
      en: "Imam Reza coach terminal, Shahid Soleimani Hwy",
    },
    at: [36.260617, 59.590218],
    operator: "mapna",
    plugs: [
      ["chademo", 50, 1],
      ["type2", null, 1],
    ],
  },
  {
    id: "mashhad-nebka-2016-hadizadeh",
    name: { fa: "نبکا ۲۰۱۶ هادی‌زاده", en: "Nebka 2016 Hadizadeh" },
    address: {
      fa: "ابتدای جاده شاندیز، حاشیه خیابان جردن",
      en: "Jordan St, start of Shandiz Road",
    },
    at: [36.35091, 59.43934],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "mashhad-iran-khodro-zahmatkesh",
    name: {
      fa: "ایران‌خودرو زحمتکش (کد ۳۱۰۶)",
      en: "Iran Khodro Zahmatkesh (3106)",
    },
    address: {
      fa: "کیلومتر ۶ جاده شاندیز، نبش مدرس ۱۶",
      en: "Corner of Modarres 16, km 6 Shandiz Road",
    },
    at: [36.38114, 59.4142],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "mashhad-forough-shopping-centre",
    name: { fa: "مجتمع تجاری فروغ", en: "Forough shopping centre" },
    address: {
      fa: "بولوار مصلی، مصلی ۹",
      en: "Mosalla 9, Mosalla Blvd",
    },
    at: [36.27163, 59.63247],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "mashhad-pars-mobtaker-fartak",
    name: { fa: "پارس مبتکر فرتاک", en: "Pars Mobtaker Fartak" },
    address: {
      fa: "شهرک صنعتی توس، فاز ۴، بلوار چاپ و نشر، چاپ و نشر ۴.۱، قطعه ۱۱۴۹",
      en: "Plot 1149, Chap-o-Nashr 4.1, Chap-o-Nashr Blvd, Phase 4, Toos Industrial Park",
    },
    at: [36.42919, 59.40195],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "mashhad-aseman-1",
    name: { fa: "مجتمع تجاری آسمان ۱", en: "Aseman 1 shopping centre" },
    address: {
      fa: "میدان ۱۷ شهریور، بلوار شیرودی، خیابان شهید حنایی، پارکینگ آسمان",
      en: "Aseman car park, Shahid Hannaei St, Shiroudi Blvd, 17 Shahrivar Square",
    },
    at: [36.274341, 59.618068],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "mashhad-tara-hotel",
    name: { fa: "هتل تارا", en: "Tara Hotel" },
    address: {
      fa: "خیابان آیت‌الله شیرازی، شیرازی ۱۹، پارکینگ هتل تارا",
      en: "Tara Hotel car park, Shirazi 19, Ayatollah Shirazi St",
    },
    at: [36.295789, 59.608731],
    operator: null,
    plugs: [],
  },
];
