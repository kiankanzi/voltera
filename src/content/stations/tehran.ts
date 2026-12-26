import type { Station } from "@/content/stations/types";

export const tehran: Station[] = [
  {
    id: "tehran-nahj-al-balagha-park",
    name: { fa: "بوستان نهج‌البلاغه", en: "Nahj al-Balagha Park" },
    address: {
      fa: "پونک، بلوار ایوانک، ضلع غربی بوستان نهج‌البلاغه",
      en: "West side of Nahj al-Balagha Park, Eyvanak Blvd, Punak",
    },
    at: [35.756853, 51.343771],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 2],
      ["type2", 7, 2],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-exhibition-center",
    name: {
      fa: "نمایشگاه بین‌المللی تهران",
      en: "Tehran International Exhibition Center",
    },
    address: {
      fa: "بزرگراه شهید چمران، نمایشگاه بین‌المللی، پارکینگ غربی",
      en: "West car park, International Exhibition Center, Chamran Hwy",
    },
    at: [35.787415, 51.395673],
    operator: null,
    plugs: [["dc", 120, null]],
    hours: "always",
  },
  {
    id: "tehran-milad-tower",
    name: { fa: "برج میلاد", en: "Milad Tower" },
    address: {
      fa: "بزرگراه شیخ فضل‌الله نوری، مسیر اختصاصی برج میلاد",
      en: "Milad Tower access road, Sheikh Fazlollah Nouri Hwy",
    },
    at: [35.746632, 51.374447],
    operator: "mapna",
    plugs: [["gbt-dc", 120, 4]],
  },
  {
    id: "tehran-platinum-mall",
    name: { fa: "پلاتینیوم", en: "Platinum Mall" },
    address: {
      fa: "خیابان شریعتی، نبش خیابان قبا، پارکینگ طبقاتی پلاتینیوم",
      en: "Platinum multi-storey car park, corner of Shariati St and Qoba St",
    },
    at: [35.757398, 51.448021],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 3],
      ["ccs2", 120, 1],
    ],
    access: "private-cars",
  },
  {
    id: "tehran-payambaran-hospital",
    name: { fa: "بیمارستان پیامبران", en: "Payambaran Hospital" },
    address: {
      fa: "صادقیه، بلوار آیت‌الله کاشانی، بلوار اباذر",
      en: "Abazar Blvd, Ayatollah Kashani Blvd, Sadeghiyeh",
    },
    at: [35.734162, 51.327167],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 120, 1],
      ["ccs2", 120, 1],
    ],
  },
  {
    id: "tehran-azadi-square",
    name: { fa: "میدان آزادی", en: "Azadi Square" },
    address: {
      fa: "بزرگراه لشگری، میدان آزادی (محله استاد معین)",
      en: "Azadi Square, Lashgari Hwy (Ostad Moein)",
    },
    at: [35.700945, 51.340069],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
      ["type2", 7, 2],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-district-6",
    name: { fa: "شهرداری منطقه ۶", en: "District 6 Municipality" },
    address: {
      fa: "خیابان کریم‌خان زند، بین خیابان‌های ملایی و شاهد",
      en: "Karimkhan-e Zand St, between Mollaei St and Shahed St",
    },
    at: [35.712488, 51.409793],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
      ["type2", 7, 1],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-taxi-organization-1",
    name: { fa: "تاکسیرانی شماره ۱", en: "Taxi Organization, No. 1" },
    address: {
      fa: "میدان انقلاب، خیابان آزادی، جنب خیابان بهزاد، کنار سازمان مدیریت تاکسیرانی",
      en: "Beside the Taxi Organization, Azadi St, next to Behzad St, Enghelab Square",
    },
    at: [35.700316, 51.38627],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 3],
      ["ccs2", 60, 3],
    ],
  },
  {
    id: "tehran-district-9",
    name: { fa: "شهرداری منطقه ۹", en: "District 9 Municipality" },
    address: {
      fa: "خیابان آزادی، محله استاد معین، شهرداری منطقه ۹",
      en: "District 9 Municipality, Azadi St, Ostad Moein",
    },
    at: [35.699653, 51.346383],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
      ["type2", 7, 2],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-district-8",
    name: { fa: "شهرداری منطقه ۸", en: "District 8 Municipality" },
    address: {
      fa: "بزرگراه شهید سلیمانی، خیابان دردشت، خیابان یعقوبی، روبه‌روی سرای محله",
      en: "Yaqoubi St, opposite the neighbourhood centre, Dardasht St, Shahid Soleimani Hwy",
    },
    at: [35.731109, 51.506928],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 2],
      ["ccs2", 60, 2],
    ],
  },
  {
    id: "tehran-kerman-motor",
    name: { fa: "کرمان موتور", en: "Kerman Motor" },
    address: {
      fa: "کیلومتر ۱۶ جاده مخصوص کرج، بلوار کرمان خودرو، بلوار نخل (خیابان ۵۶)",
      en: "Nakhl Blvd (56th St), Kerman Khodro Blvd, km 16 Karaj Special Road",
    },
    at: [35.721711, 51.161693],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 2],
      ["ccs2", 60, 2],
    ],
  },
  {
    id: "tehran-espinas-palace-hotel",
    name: { fa: "هتل اسپیناس پالاس", en: "Espinas Palace Hotel" },
    address: {
      fa: "سعادت‌آباد، میدان بهرود، خیابان عابدی، خیابان ۳۳، پلاک ۲۱",
      en: "No. 21, 33rd St, Abedi St, Behroud Square, Saadat Abad",
    },
    at: [35.793128, 51.355909],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 60, 1],
      ["ccs2", 60, 1],
      ["gbt-dc", 30, 3],
      ["ccs2", 30, 3],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-nebka-1715-zarei",
    name: { fa: "نبکا ۱۷۱۵ زارعی", en: "Nebka 1715 Zarei" },
    address: {
      fa: "کیلومتر ۹ جاده مخصوص کرج، بعد از بزرگراه آزادگان، جنب شهر خودرو، پلاک ۱۸۳",
      en: "No. 183, next to Shahr-e Khodro, after Azadegan Hwy, km 9 Karaj Special Road",
    },
    at: [35.71044, 51.240445],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 1],
      ["ccs2", 30, 1],
    ],
  },
  {
    id: "tehran-galleria-mall",
    name: { fa: "مرکز خرید گالریا", en: "Galleria Mall" },
    address: {
      fa: "ولنجک، خیابان دکتر فرهنگ (سیزدهم)",
      en: "Dr Farhang St (13th St), Velenjak",
    },
    at: [35.807157, 51.403876],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 4],
      ["ccs2", 30, 4],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-espinas-persian-gulf-hotel",
    name: { fa: "هتل اسپیناس خلیج فارس", en: "Espinas Persian Gulf Hotel" },
    address: {
      fa: "بلوار کشاورز، نزدیک میدان ولیعصر",
      en: "Keshavarz Blvd, near Valiasr Square",
    },
    at: [35.709671, 51.401186],
    operator: "mapna",
    plugs: [
      ["gbt-dc", 30, 2],
      ["ccs2", 30, 2],
    ],
  },
  {
    id: "tehran-iran-mall",
    name: { fa: "ایران‌مال", en: "Iran Mall" },
    address: {
      fa: "بزرگراه شهید خرازی، پارکینگ نمایشگاه ایران‌مال",
      en: "Iran Mall exhibition car park, Kharrazi Hwy",
    },
    at: [35.753631, 51.19277],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-golestan-mall",
    name: { fa: "مرکز خرید گلستان", en: "Golestan Mall" },
    address: {
      fa: "شهرک غرب، خیابان ایران‌زمین، ابتدای خیابان مهستان",
      en: "Start of Mahestan St, Iran Zamin St, Shahrak-e Gharb",
    },
    at: [35.753287, 51.374036],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-orkideh-restaurant",
    name: { fa: "رستوران ارکیده", en: "Orkideh Restaurant" },
    address: {
      fa: "میدان آرژانتین، ابتدای خیابان الوند",
      en: "Start of Alvand St, Argentina Square",
    },
    at: [35.737732, 51.41441],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
    access: "customers",
  },
  {
    id: "tehran-parsian-evin-hotel",
    name: { fa: "هتل پارسیان اوین", en: "Parsian Evin Hotel" },
    address: {
      fa: "تقاطع بزرگراه شهید چمران و بزرگراه یادگار امام",
      en: "Junction of Chamran Hwy and Yadegar-e Emam Hwy",
    },
    at: [35.789046, 51.389882],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
    access: "customers",
  },
  {
    id: "tehran-palladium-mall",
    name: { fa: "پالادیوم", en: "Palladium Mall" },
    address: {
      fa: "زعفرانیه، خیابان مقدس اردبیلی، کوچه عروضی",
      en: "Arouzi Alley, Moqaddas Ardabili St, Zaferaniyeh",
    },
    at: [35.797704, 51.413273],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-lidoma",
    name: { fa: "لیدوما", en: "Lidoma" },
    address: {
      fa: "شهرک غرب، ابتدای بلوار فرحزادی",
      en: "Start of Farahzadi Blvd, Shahrak-e Gharb",
    },
    at: [35.752911, 51.363629],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-fereshteh-24",
    name: { fa: "فرشته ۲۴", en: "Fereshteh 24" },
    address: {
      fa: "الهیه، خیابان شهید فیاضی (فرشته)، پلاک ۲۴",
      en: "24 Shahid Fayyazi St (Fereshteh), Elahiyeh",
    },
    at: [35.786343, 51.428202],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-hedish-mall",
    name: { fa: "هدیش مال", en: "Hedish Mall" },
    address: {
      fa: "میدان هروی، خیابان موسوی (گلستان پنجم)",
      en: "Mousavi St (Golestan 5th), Heravi Square",
    },
    at: [35.765454, 51.480663],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-rosha",
    name: { fa: "روشا", en: "Rosha" },
    address: {
      fa: "نیاوران، تقاطع خیابان عمار و خیابان شهید لواسانی",
      en: "Corner of Ammar St and Shahid Lavasani St, Niavaran",
    },
    at: [35.807849, 51.446385],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-hamila",
    name: { fa: "همیلا", en: "Hamila" },
    address: {
      fa: "پونک، بلوار همیلا (شهید فلاح‌زاده)، نبش خیابان پارک",
      en: "Corner of Park St, Hamila Blvd (Shahid Fallahzadeh), Punak",
    },
    at: [35.75884, 51.338595],
    operator: "xvgo",
    plugs: [
      ["type2", 11, 1],
      ["gbt-ac", 11, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-iranshahr",
    name: {
      fa: "شهرداری تهران (ایرانشهر)",
      en: "Tehran Municipality, Iranshahr",
    },
    address: {
      fa: "خیابان ایرانشهر، نزدیک خیابان طالقانی، روبه‌روی معاونت حمل‌ونقل و ترافیک شهرداری",
      en: "Iranshahr St, near Taleghani St, opposite the city’s transport and traffic office",
    },
    at: [35.707627, 51.419785],
    operator: "mapna",
    plugs: [["type2", 7, 1]],
  },
  {
    id: "tehran-hafez-car-park",
    name: { fa: "پارکینگ حافظ", en: "Hafez car park" },
    address: {
      fa: "خیابان حافظ، بین بن‌بست کابلی و خیابان کریم‌خان زند",
      en: "Hafez St, between Kaboli Alley and Karimkhan-e Zand St",
    },
    at: [35.712775, 51.411187],
    operator: "mapna",
    plugs: [
      ["type2", 7, 2],
      ["gbt-ac", 7, 4],
    ],
  },
  {
    id: "tehran-ab-o-atash-park",
    name: { fa: "بوستان آب و آتش", en: "Ab-o-Atash Park" },
    address: {
      fa: "بزرگراه حقانی، خیابان سیدجعفر شهیدی",
      en: "Seyyed Jafar Shahidi St, off Haqqani Hwy",
    },
    at: [35.749739, 51.417217],
    operator: "mapna",
    plugs: [
      ["type2", 7, 2],
      ["gbt-ac", 7, 2],
    ],
  },
  {
    id: "tehran-taleghani-car-park",
    name: { fa: "پارکینگ طالقانی", en: "Taleghani car park" },
    address: {
      fa: "خیابان شریعتی، خیابان نقدی، پلاک ۳",
      en: "3 Naqdi St, off Shariati St",
    },
    at: [35.707629, 51.43372],
    operator: "mapna",
    plugs: [
      ["type2", 7, 1],
      ["gbt-ac", 7, 4],
    ],
  },
  {
    id: "tehran-amir-kabir-car-park",
    name: { fa: "پارکینگ امیرکبیر", en: "Amir Kabir car park" },
    address: {
      fa: "سه‌راه شکوفه، بعد از تونل امیرکبیر، خیابان رضا آذرباد، پارکینگ طبقاتی امیرکبیر",
      en: "Amir Kabir multi-storey car park, Reza Azarbad St, after Amir Kabir Tunnel, Shokoufeh Junction",
    },
    at: [35.68243, 51.449737],
    operator: "mapna",
    plugs: [
      ["type2", 7, 1],
      ["gbt-ac", 7, 3],
    ],
  },
  {
    id: "tehran-saadi-car-park",
    name: { fa: "پارکینگ سعدی", en: "Saadi car park" },
    address: {
      fa: "خیابان ناصرخسرو، پاساژ سعدی، پارکینگ طبقاتی سعدی، طبقه بالا",
      en: "Upper level, Saadi multi-storey car park, Saadi Arcade, Naser Khosrow St",
    },
    at: [35.682781, 51.423309],
    operator: "mapna",
    plugs: [
      ["type2", 7, 2],
      ["gbt-ac", 7, 3],
    ],
  },
  {
    id: "tehran-farmehr",
    name: { fa: "فرمهر", en: "Farmehr" },
    address: {
      fa: "خیابان دربند، نبش کوچه یغما، پلاک ۱",
      en: "No. 1, corner of Yaghma Alley, Darband St",
    },
    at: [35.8139, 51.430818],
    operator: "mapna",
    plugs: [
      ["type2", 7, 1],
      ["gbt-ac", 7, 1],
    ],
  },
  {
    id: "tehran-beyhaqi-market",
    name: { fa: "بازار بیهقی", en: "Beyhaqi Market" },
    address: {
      fa: "میدان آرژانتین، خیابان بیهقی، بازار میوه و تره‌بار بیهقی",
      en: "Beyhaqi fruit and vegetable market, Beyhaqi St, Argentina Square",
    },
    at: [35.735778, 51.41925],
    operator: null,
    plugs: [["type2", null, null]],
  },
  {
    id: "tehran-velayat-park",
    name: { fa: "بوستان ولایت", en: "Velayat Park" },
    address: {
      fa: "خیابان برادران عبدی، بوستان ولایت (منطقه ۱۹)",
      en: "Velayat Park, Baradaran-e Abdi St, District 19",
    },
    at: [35.640972, 51.38875],
    operator: null,
    plugs: [["type2", null, null]],
  },
  {
    id: "tehran-andisheh-mall",
    name: { fa: "مرکز خرید اندیشه", en: "Andisheh Mall" },
    address: {
      fa: "خیابان شهید قندی، بین شریعتی و سهروردی، پارکینگ مرکز خرید اندیشه",
      en: "Andisheh Mall car park, Shahid Qandi St, between Shariati St and Sohrevardi St",
    },
    at: [35.739194, 51.444778],
    operator: null,
    plugs: [["type2", null, null]],
  },
];
