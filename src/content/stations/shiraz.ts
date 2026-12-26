import type { Station } from "@/content/stations/types";

export const shiraz: Station[] = [
  {
    id: "shiraz-khold-e-barin-park",
    name: { fa: "بوستان خلدبرین", en: "Khold-e Barin Park" },
    address: {
      fa: "بلوار شهید بهشتی، بوستان خلدبرین، کنار فروشگاه رفاه",
      en: "Khold-e Barin Park, beside the Refah store, Shahid Beheshti Blvd",
    },
    at: [29.62225, 52.513214],
    operator: "mapna",
    plugs: [["gbt-dc", 120, 2]],
    hours: [6, 21],
  },
  {
    id: "shiraz-maali-abad",
    name: { fa: "معالی‌آباد", en: "Maali Abad" },
    address: {
      fa: "بلوار چمران، پل معالی‌آباد، پارکینگ پیاده‌راه سلامت",
      en: "Salamat Walkway car park, Maali Abad Bridge, Chamran Blvd",
    },
    at: [29.686862, 52.47489],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
    ],
    hours: "always",
  },
  {
    id: "shiraz-hedayat-car-park",
    name: { fa: "پارکینگ هدایت", en: "Hedayat car park" },
    address: {
      fa: "بلوار انقلاب اسلامی، خیابان هدایت شرقی",
      en: "East Hedayat St, Enqelab-e Eslami Blvd",
    },
    at: [29.62121, 52.529026],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "shiraz-nebka-2620-mohammadi",
    name: { fa: "نبکا ۲۶۲۰ محمدی", en: "Nebka 2620 Mohammadi" },
    address: {
      fa: "بلوار امیرکبیر، نبش کوچه ۴۹",
      en: "Corner of Alley 49, Amir Kabir Blvd",
    },
    at: [29.61728, 52.43868],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "shiraz-bahman-motor-mohammadi",
    name: {
      fa: "بهمن موتور محمدی (کد ۱۷۴۴)",
      en: "Bahman Motor Mohammadi (1744)",
    },
    address: {
      fa: "بلوار امیرکبیر، کوچه ۴۵",
      en: "Alley 45, Amir Kabir Blvd",
    },
    at: [29.617443, 52.444497],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "shiraz-bein-ol-haramein-car-park",
    name: { fa: "پارکینگ بین‌الحرمین", en: "Bein ol-Haramein car park" },
    address: {
      fa: "خیابان حضرتی، نزدیک حرم شاهچراغ، پارکینگ بین‌الحرمین",
      en: "Bein ol-Haramein car park, Hazrati St, near Shah Cheragh Shrine",
    },
    at: [29.60776, 52.54249],
    operator: "mapna",
    plugs: [["gbt-ac", 7, 2]],
  },
  {
    id: "shiraz-azin-car-park",
    name: { fa: "پارکینگ آذین", en: "Azin car park" },
    address: {
      fa: "چهارراه مشیر، بلوار قاآنی شمالی، کوچه ۱۸",
      en: "Alley 18, North Qaani Blvd, Moshir Crossroads",
    },
    at: [29.61587, 52.53684],
    operator: "mapna",
    plugs: [["gbt-ac", 7, 2]],
  },
  {
    id: "shiraz-neshat-car-park",
    name: { fa: "پارکینگ نشاط", en: "Neshat car park" },
    address: {
      fa: "بلوار کریم‌خان زند، خیابان نشاط، خیابان خبرنگار",
      en: "Khabarnegar St, Neshat St, Karimkhan-e Zand Blvd",
    },
    at: [29.62996, 52.524741],
    operator: "mapna",
    plugs: [["gbt-ac", 7, 4]],
  },
  {
    id: "shiraz-elysee-hotel",
    name: { fa: "هتل الیزه", en: "Elysee Hotel" },
    address: {
      fa: "معالی‌آباد، خیابان پزشکان",
      en: "Pezeshkan St, Maali Abad",
    },
    at: [29.677515, 52.460067],
    operator: "mapna",
    plugs: [["gbt-ac", 7, 1]],
    access: "customers",
  },
  {
    id: "shiraz-sina-electric",
    name: { fa: "برق و الکترونیک سینا", en: "Sina Electric and Electronics" },
    address: {
      fa: "بلوار امیرکبیر، خیابان صنعتگر، بین کوچه‌های ۶ و ۸",
      en: "Between Alleys 6 and 8, Sanatgar St, Amir Kabir Blvd",
    },
    at: [29.6108, 52.4825],
    approximate: true,
    operator: null,
    plugs: [],
  },
  {
    id: "shiraz-iran-khodro-dehqanzadeh",
    name: {
      fa: "ایران‌خودرو دهقان‌زاده (کد ۲۲۲۵)",
      en: "Iran Khodro Dehqanzadeh (2225)",
    },
    address: {
      fa: "بلوار ارتش، کوچه ۳۳، روبه‌روی ۲۰ متری امام حسین",
      en: "Alley 33, opposite 20-Metri Emam Hossein St, Artesh Blvd",
    },
    at: [29.59573, 52.53681],
    approximate: true,
    operator: null,
    plugs: [],
  },
];
