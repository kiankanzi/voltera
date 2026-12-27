import type { AreaId } from "@/content/stations/types";

/** The stations at places that people know by name. A list names them first. */
export const known: Record<AreaId, string[]> = {
  isfahan: [
    "isfahan-soffeh",
    "isfahan-bagh-e-golha",
    "isfahan-sepahan-shahr",
    "isfahan-milad-noor",
    "isfahan-parsian-kowsar-hotel",
  ],
  tehran: [
    "tehran-milad-tower",
    "tehran-azadi-square",
    "tehran-iran-mall",
    "tehran-espinas-palace-hotel",
    "tehran-nahj-al-balagha-park",
  ],
  north: [
    "north-hyperme-amol",
    "north-mizban-hotel",
    "north-maral-setareh-chalus",
    "north-narenjestan-hotel",
  ],
  south: [
    "south-arg-e-jadid-hotel",
    "south-shoura-park-kerman",
    "south-maral-setareh-shahreza",
    "south-kish-city-park",
  ],
  west: [
    "west-qazvin-toll-station",
    "west-iran-transfo",
    "west-mellat-park-arak",
    "west-naroon-mall",
  ],
  mashhad: [
    "mashhad-azadi-car-park",
    "mashhad-khosravi-car-park",
    "mashhad-parastar-car-park",
    "mashhad-imam-reza-terminal",
  ],
  shiraz: ["shiraz-khold-e-barin-park", "shiraz-hedayat-car-park"],
  east: [
    "east-maral-setareh-miandasht",
    "east-sabzevar-terminal",
    "east-maral-setareh-zafaraniyeh",
  ],
  qom: [
    "qom-mehr-o-mah",
    "qom-maral-setareh-mahtab",
    "qom-72-tan-square",
    "qom-alavi-park",
  ],
  karaj: ["karaj-mapna-boulevard", "karaj-kiamall", "karaj-mammut"],
};
