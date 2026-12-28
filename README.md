# voltera

![Voltera: Explore Iran by Electric Car](src/app/en/opengraph-image.jpg)

Landing page for Voltera, an EV-charging platform for drivers in Iran, for desktop, tablet and phone. The brand and its look come from a [design concept by Ikbal Mahmud (@uiuxikbal)](https://www.instagram.com/p/DhIU-UAIGUA/). The pictures are real places in Iran.

The page is in Persian at `/`, read from right to left, and in English at `/en`.

Built with Next.js 16, React 19, Tailwind CSS 4, and [shadcn/ui](https://ui.shadcn.com) (sheet and button).

## What visitors can do

- **Choose a trip and a car once.** The first screen, the services, the trips and the closing then answer for that car and that road. The choice is kept in the visitor's browser for the next visit, and a link can carry it, for example `/?car=q4#trip-yazd`.
- **See where the stations are.** Ten pictures, one for each area: the more stations, the larger the picture. Visitors compare fast, confirmed, MAPNA and Tesla Charge stations, and open a picture for its networks, plugs and best-known stations.
- **Find a station.** 178 charging stations in 46 Iranian cities and along the freeways, sorted into ten areas. Visitors open an area and the map flies in, search for a city, street or station, or show only fast chargers, one kind of plug or what is nearby. Every station shows how certain it is, who lists it and, where known, when it was last checked, and opens in Balad or Google Maps. The footer finds the nearest station in one step. A visitor's location stays in the browser.
- **See what a charge gives their car:** the share of the battery after a night at home, the time from 20% to 80% on two fast chargers, and the destinations within reach.
- **Plan a trip** from Tehran to Isfahan, Shiraz, Yazd, Mashhad, Rasht, Ramsar, Babolsar or Tabriz with one of seven electric cars sold in Iran. The page draws the heights of the road and the level of the battery, says where to charge and for how long, and says so when a stretch without a working fast charger is too long for the car. The trip opens in Google Maps with its stops, or goes to somebody else as a link.
- **Find their plug.** GB/T, CCS2 and Type 2 are drawn and explained, each with the stations that have it.
- **Read how it works,** from finding a station to paying there.

The page scrolls as any other. A link to somewhere far away changes the place at once, with a short fade. Visitors who prefer reduced motion get no fade, and without JavaScript every station is still listed.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command             | What it does                |
| ------------------- | --------------------------- |
| `npm run dev`       | Development server          |
| `npm run build`     | Production build            |
| `npm start`         | Serves the production build |
| `npm run lint`      | ESLint                      |
| `npm run typecheck` | TypeScript                  |

## Where things are

| To change                                 | Go to                                                                     |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| Any text or link                          | `src/content/fa.ts` (Persian) and `src/content/en.ts` (English)           |
| A charging station                        | The file of its area in `src/content/stations/`                           |
| The pages that list the stations          | `src/content/stations/sources.ts`                                         |
| A trip or an electric car                 | `src/content/trips.ts` and `src/content/cars.ts`                          |
| A photo, its place and its credit         | `src/content/photos.ts`, with the files in `src/assets/photos/`           |
| A section                                 | `src/components/sections/`                                                |
| Colours and type sizes                    | `src/app/globals.css`                                                     |
| The styles of the sections                | `src/app/sections.css`, and `src/app/scenes.css` for the charging network |
| How the pictures of the areas are divided | `src/lib/mosaic.ts`                                                       |
| How the page moves to a link              | `src/lib/travel.ts`                                                       |
| The trip and the car of the whole page    | `src/components/journey.tsx` and `src/lib/journey.ts`                     |
| How a charge and a trip are estimated     | `src/lib/charge.ts` and `src/lib/trip.ts`                                 |
| The drawings of the plugs                 | `src/components/sections/socket-drawing.tsx`                              |

Both languages share every component, and TypeScript reports a text that one of them lacks. A station needs only one entry: the list, the search, the pin on the map and the numbers in the texts all come from it. The pin is placed by latitude and longitude, so it has to lie inside the map of its area in `src/content/stations/maps.ts`.

## How certain the stations are

Nobody visited the stations for this list. It compares [Open Charge Map](https://openchargemap.org) with announcements by the operators and cities, news reports, drivers' lists and the list of a car maker (MVM), and shows the result on every station:

| Mark                         | Meaning                                                   | Stations |
| ---------------------------- | --------------------------------------------------------- | -------- |
| Confirmed                    | At least two sources list it, and none knows of a problem | 118      |
| Reported                     | Only one source lists it                                  | 57       |
| Partly working               | A source says that some of its chargers are out of order  | 2        |
| Fault reported               | A source says that it does not work                       | 1        |
| Not open yet, out of service | On the map, but not counted in the 178                    | 2        |

`statusOf` in `src/lib/stations.ts` works the mark out from the sources of a station and its `condition`. Trips only stop at stations that are confirmed or reported and are known to have a direct-current charger. Where nobody published its power, they reckon with 30 kW and say so.

## Before it goes live

- **No prices.** The page deliberately shows none.
- **Contact details.** The footer has no email address, postal address or social links yet: set them in `src/content/company.ts`, and the page shows them.
- **The stations belong to other networks,** such as MAPNA, not to Voltera, and the page says so. The list was compiled in December 2026, most of it from data that was last checked in February 2026, and it is not complete. No open station was known to us in Hamadan, Urmia, Ardabil or Ilam, for example. For 16 stations, 13 of them known only from the list of MVM, neither the kind of plug nor the power is known, and 17 are placed only roughly. Check the list again before you rely on it.
- **Trips and charging times are rough estimates,** and the page says so. They assume 65% of the range that the maker states, more for climbs, 80% of a charger's rated power, and slower charging above 80%. Wind, heat, speed and load are left out. The night at home counts eight hours at 7 kW.
- **The figures of the cars** come from Iranian sellers and car magazines, listed below. They were read in search results, because most of these pages could not be opened during the work. Compare them with the importer's data sheets.
- **Links to Balad** follow the pattern of its shared links, but could not be tried from the machine where this was built. The trips in Google Maps were tried.
- **News of new stations.** The form for mobile numbers is hidden, because it does not send them anywhere yet. Connect it in `src/components/updates-form.tsx`, then set `updates` in `src/content/company.ts`, and the footer shows it.
- **Your domain.** Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so social previews use the right address. On Vercel the project's production domain is used if you leave it out.

## Credits

**Design concept:** [Ikbal Mahmud](https://www.instagram.com/p/DhIU-UAIGUA/). The logo, the look and the order of the sections follow their published concept. The pictures of the areas, the station finder, the trip planner and the Persian version were added here.

**Photos:** all taken in Iran. They are cropped, darkened and colour-graded, and none is mirrored. The agency's watermark is cropped from the photo of Besat Terminal, so its credit on the page has to stay.

| Where                          | What it shows                   | Photographer                                                                                                                                                                                                                                                                                               | Licence                                                       |
| ------------------------------ | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| First screen                   | Milad Tower, Tehran             | [Majid Masajedi](https://unsplash.com/photos/time-lapse-photography-of-city-road-during-night-time-Kra8K-sy8ms)                                                                                                                                                                                            | [Unsplash](https://unsplash.com/license)                      |
| Stations: Isfahan              | Si-o-se-pol, Isfahan            | [mahdi karimi](https://unsplash.com/photos/XA3X-mKRu5Q)                                                                                                                                                                                                                                                    | [Unsplash](https://unsplash.com/license)                      |
| Stations: Tehran               | Mirdamad, Tehran                | [Omid Armin](https://unsplash.com/photos/lX7_ZYZDVnc)                                                                                                                                                                                                                                                      | [Unsplash](https://unsplash.com/license)                      |
| Stations: Gilan and Mazandaran | The road to Bandpey, Mazandaran | [Sadegh Ghanbari](https://unsplash.com/photos/winding-road-through-green-mountain-valley--GQkIzeLKrM)                                                                                                                                                                                                      | [Unsplash](https://unsplash.com/license)                      |
| Stations: centre and south     | The wind catchers of Yazd       | [Hasan Almasi](https://unsplash.com/photos/2a8LroU6ODY)                                                                                                                                                                                                                                                    | [Unsplash](https://unsplash.com/license)                      |
| Stations: western Iran         | Tabriz and its mountains        | [mohamad hajizade](https://unsplash.com/photos/8pOWsMJ-Q7M)                                                                                                                                                                                                                                                | [Unsplash](https://unsplash.com/license)                      |
| Stations: Mashhad              | Mashhad at night                | [Ahmad Pishnamazi](https://unsplash.com/photos/60an4aKoino)                                                                                                                                                                                                                                                | [Unsplash](https://unsplash.com/license)                      |
| Stations: eastern Iran         | A road at Gonabad               | [Matt Dastmard](https://unsplash.com/photos/t08egtyYdy4)                                                                                                                                                                                                                                                   | [Unsplash](https://unsplash.com/license)                      |
| Stations: Qom and its freeways | A road at the edge of Qom       | [Mostafa Meraji](https://commons.wikimedia.org/wiki/File:Exposure_time-qom_city-Iran-2012-photo_by_mostafa_meraji_02.jpg)                                                                                                                                                                                  | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Stations: Karaj                | A lake in Karaj                 | [Ali Kalantar](https://www.pexels.com/photo/clear-lake-reflecting-mountains-4146757/)                                                                                                                                                                                                                      | [Pexels](https://www.pexels.com/license/)                     |
| Stations: Shiraz               | Shiraz after sunset             | [Hossein Mtl](https://unsplash.com/photos/qJeXQs7Im-Q)                                                                                                                                                                                                                                                     | [Unsplash](https://unsplash.com/license)                      |
| Fast charging                  | Besat Terminal, Tehran          | [Seyed Javad Mirhosseini, Tehran Picture Agency](https://commons.wikimedia.org/wiki/File:%D8%A7%DB%8C%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%B4%D8%A7%D8%B1%DA%98_%D8%AE%D9%88%D8%AF%D8%B1%D9%88%D9%87%D8%A7%DB%8C_%D8%A8%D8%B1%D9%82%DB%8C_%D9%BE%D8%A7%DB%8C%D8%A7%D9%86%D9%87_%D8%A8%D8%B9%D8%AB%D8%AA3.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)     |
| Charging at home               | Darband, Tehran                 | [Roozbeh Eslami](https://unsplash.com/photos/o6qXGpKUXiQ)                                                                                                                                                                                                                                                  | [Unsplash](https://unsplash.com/license)                      |
| Public charging                | Tehran below the Alborz         | [Masih Khazeni](https://unsplash.com/photos/cityscape-with-tall-buildings-green-trees-and-snow-capped-mountains-APr-dPGP2_Y)                                                                                                                                                                               | [Unsplash](https://unsplash.com/license)                      |
| Map and trip planner           | Road to Filband, Mazandaran     | [Sadegh Ghanbari](https://unsplash.com/photos/xSoYMok7A7A)                                                                                                                                                                                                                                                 | [Unsplash](https://unsplash.com/license)                      |
| Trip to Isfahan                | Naqsh-e Jahan Square, Isfahan   | [Sana Karimi](https://unsplash.com/photos/7y1CSiSrt3o)                                                                                                                                                                                                                                                     | [Unsplash](https://unsplash.com/license)                      |
| Trip to Shiraz                 | Quran Gate, Shiraz              | [Sajjad Ahmadi](https://unsplash.com/photos/WA3NQzXqFko)                                                                                                                                                                                                                                                   | [Unsplash](https://unsplash.com/license)                      |
| Trip to Yazd                   | Old town of Yazd                | [Hasan Almasi](https://unsplash.com/photos/Jp3OEDO4Q-8)                                                                                                                                                                                                                                                    | [Unsplash](https://unsplash.com/license)                      |
| Trip to Mashhad                | Mashhad from the hills          | [Ahmad Pishnamazi](https://unsplash.com/photos/3zILBiPr0C4)                                                                                                                                                                                                                                                | [Unsplash](https://unsplash.com/license)                      |
| Trip to Rasht                  | Municipality Square, Rasht      | [Mostafa Yekrangi](https://unsplash.com/photos/g-2wssXHR_o)                                                                                                                                                                                                                                                | [Unsplash](https://unsplash.com/license)                      |
| Trip to Ramsar                 | Ramsar and the Caspian Sea      | [Mehrshad Rajabi](https://unsplash.com/photos/4At4Wp8Hw6U)                                                                                                                                                                                                                                                 | [Unsplash](https://unsplash.com/license)                      |
| Trip to Babolsar               | River in Babolsar               | [amir Nik](https://unsplash.com/photos/jZt7v_eT8h4)                                                                                                                                                                                                                                                        | [Unsplash](https://unsplash.com/license)                      |
| Trip to Tabriz                 | Cable-stayed bridge, Tabriz     | [Mahdi Moghaddas](https://unsplash.com/photos/1B8HjuwSba4)                                                                                                                                                                                                                                                 | [Unsplash](https://unsplash.com/license)                      |
| Step three                     | The road to Paveh, Kermanshah   | [Shima B.](https://unsplash.com/photos/a-car-driving-down-a-road-in-the-mountains-TMTU7DSCd_Q)                                                                                                                                                                                                             | [Unsplash](https://unsplash.com/license)                      |
| Closing                        | Khaju Bridge, Isfahan           | [Behnam Usefi](https://unsplash.com/photos/a-large-building-with-many-lights-HAo2esbjuVY)                                                                                                                                                                                                                  | [Unsplash](https://unsplash.com/license)                      |

**Stations:** positions, plugs and most addresses come from [Open Charge Map](https://openchargemap.org) and its contributors ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The addresses were compared with other lists, reworded and translated. Stations that it does not have come from announcements by the operators and the cities, news reports, drivers' lists and the list of MVM. Each station names its sources in its file.

**Maps and roads:** streets, freeways and names from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap contributors. The lines in `highways.ts` and the distances in `trips.ts` are derived from it and are available under the [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Borders and coasts from [Natural Earth](https://www.naturalearthdata.com) (public domain). Terrain and the heights of the roads from [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/): SRTM and GMTED2010 courtesy of the U.S. Geological Survey, ETOPO1 courtesy of NOAA. The page has to keep its line under the map that names OpenStreetMap and Open Charge Map.

**Cars:** batteries, ranges and charging times as given for the Iranian market.

| Car            | Pages                                                                                                                                                                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Dongfeng E70   | [Gadget News](https://gadgetnews.net/1037699/dongfeng-e70-iran-khodro-taxi/), [Khodro45](https://khodro45.com/mag/dongfeng-e70)                                                                                                                  |
| Luna GRE       | [Gadget News](https://gadgetnews.net/859867/iran-khodro-luna-gre-specs-cataloge/)                                                                                                                                                                |
| KMC EJ7        | [Bama](https://bama.ir/car-reviews/kmc/ej7-specs-1475-plus), [Gadget News](https://gadgetnews.net/938012/optional-version-electric-car-kmc-ej7-kerman-motor/)                                                                                    |
| Fownix FX EV   | [Zoomit](https://www.zoomit.ir/product/fownix-fx-ev/), [Bama](https://bama.ir/car-reviews/fownix/fxev-specs-1532-kw150), [Digiato](https://digiato.com/introduction-review-of-car/close-look-at-fownix-fx-ev-newest-electric-car-in-the-country) |
| Honda e:NS1    | [Gadget News](https://gadgetnews.net/1175255/honda-ens1-spec-amenities-price-electric-crossover-iranian-market/), [Bama](https://bama.ir/car-reviews/honda/ens1-specs-1525-150kwh)                                                               |
| Audi Q4 e-tron | [Bama](https://bama.ir/news/18061/audi-q4-etron-in-the-chinese-market), [Bama](https://bama.ir/car-reviews/audi/q4etron-specs-1607-40)                                                                                                           |
| Avatr 11       | [Bama](https://bama.ir/car-reviews/avatr/11ev-specs-1552-425kw), [Hamrah Mechanic](https://www.hamrah-mechanic.com/mag/avatr-11-ev-spec-features-review/)                                                                                        |

**Paying:** what the page says about Sharinet, the app of the MAPNA stations, comes from its page on [Cafe Bazaar](https://cafebazaar.ir/app/com.emapna.chargerApplication), [Bama](https://bama.ir/news/23921/) and [Digiato](https://digiato.com/car-news/digiatos-interview-with-mapna-managers).

**Font:** [Vazirmatn](https://github.com/rastikerdar/vazirmatn) by Saber Rastikerdar for both languages, under the SIL Open Font License 1.1. The copy here keeps only the characters that the page needs. The licence is in `src/app/fonts/`.

**Icons:** [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0).
