# voltera

![Voltera: Charge Smarter. Drive Further.](src/app/en/opengraph-image.jpg)

Landing page for Voltera, an EV-charging platform for drivers in Iran, for desktop, tablet and phone. The brand and its look come from a [design concept by Ikbal Mahmud (@uiuxikbal)](https://www.instagram.com/p/DhIU-UAIGUA/). The page turns it into one trip: an electric car leaves Tehran below Milad Tower, charges near Qom and arrives at Khaju Bridge in Isfahan.

The page is in Persian at `/`, read from right to left, and in English at `/en`.

Built with Next.js 16, React 19, Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com) (sheet and button) and [Radix UI](https://www.radix-ui.com) (slider).

## What visitors can do

- **Find a station.** 178 charging stations in 46 Iranian cities and along the freeways, sorted into ten areas. Visitors open an area and the map flies in, search for a city, street or station, or show only fast chargers, one kind of plug or what is nearby. Every station shows how certain it is, when it was last checked and who lists it, and opens in Balad or Google Maps. A visitor's location stays in the browser.
- **Plan a trip** from Tehran to Isfahan, Shiraz, Yazd, Mashhad, Rasht, Ramsar, Babolsar or Tabriz with one of seven electric cars sold in Iran. The page draws the heights of the road, says where to charge and for how long, and says so when a stretch without a working fast charger is too long for the car.
- **Work out a stop.** Pick a car and a charger, drag the battery, and read the time, the energy and how far it goes on the freeway.
- **Read how to pay** at a station, and the numbers for road conditions and emergencies.

Visitors who prefer reduced motion, have JavaScript switched off or use a very low window get the same content as an ordinary page that scrolls normally.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Where things are

| To change | Go to |
| --- | --- |
| Any text or link | `src/content/fa.ts` (Persian) and `src/content/en.ts` (English) |
| A charging station | The file of its area in `src/content/stations/` |
| The pages that list the stations | `src/content/stations/sources.ts` |
| A trip or an electric car | `src/content/trips.ts` and `src/content/cars.ts` |
| A photo, its place and its credit | `src/content/photos.ts`, with the files in `src/assets/photos/` |
| A section | `src/components/sections/` |
| Colours and type sizes | `src/app/globals.css` |
| What moves with the scroll | `src/app/scenes.css`, driven by `src/components/scene.tsx` |
| How a charge and a trip are estimated | `src/lib/charge.ts` and `src/lib/trip.ts` |

Both languages share every component, and TypeScript reports a text that one of them lacks. A station needs only one entry: the list, the search, the pin on the map and the numbers in the texts all come from it. The pin is placed by latitude and longitude, so it has to lie inside the map of its area in `src/content/stations/maps.ts`.

## How certain the stations are

Nobody visited the stations for this list. It compares [Open Charge Map](https://openchargemap.org) with announcements by the operators and cities, news reports, drivers' lists and the list of a car maker (MVM), and shows the result on every station:

| Mark | Meaning | Stations |
| --- | --- | --- |
| Confirmed | At least two sources list it, and none knows of a problem | 118 |
| Reported | Only one source lists it | 57 |
| Partly working | A source says that some of its chargers are out of order | 2 |
| Fault reported | A source says that it does not work | 1 |
| Not open yet, out of service | On the map, but not counted in the 178 | 2 |

`statusOf` in `src/lib/stations.ts` works the mark out from the sources of a station and its `condition`. Trips only stop at stations that are confirmed or reported and are known to have a direct-current charger. Where nobody published its power, they reckon with 30 kW and say so.

## Before it goes live

- **No prices.** The page deliberately shows none.
- **Placeholder content.** The phone number in the footer is marked as a sample. The four social icons have no link yet: set their `href` in `fa.ts` and `en.ts`. The charge on the phone screens is an example.
- **The stations belong to other networks,** such as MAPNA, not to Voltera, and the page says so. The list was compiled in December 2026, most of it from data that was last checked in February 2026, and it is not complete. No open station was known to us in Hamadan, Urmia, Ardabil or Ilam, for example. For 16 stations, 13 of them known only from the list of MVM, neither the kind of plug nor the power is known, and 17 are placed only roughly. Check the list again before you rely on it.
- **Trips and charging times are rough estimates.** They assume 65% of the range that the maker states, more for climbs, 80% of a charger's rated power, and slower charging above 80%. Wind, heat, speed and load are left out.
- **The figures of the cars** come from Iranian sellers and car magazines, listed below. They were read in search results, because most of these pages could not be opened during the work. Compare them with the importer's data sheets.
- **Links to Balad** follow the pattern of its shared links, but could not be tried from the machine where this was built.
- **News of new stations.** The form in the footer checks the mobile number but does not send it anywhere, and tells the visitor so. Connect it in `src/components/updates-form.tsx`.
- **Your domain.** Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so social previews use the right address. On Vercel the project's production domain is used if you leave it out.

## Credits

**Design concept:** [Ikbal Mahmud](https://www.instagram.com/p/DhIU-UAIGUA/). The logo, the look and the order of the sections follow their published concept. The trip through Iran, the station finder, the trip planner, the calculator and the Persian version were added here.

**Photos:** all taken in Iran. They are cropped, darkened and colour-graded, and none is mirrored. On the first one the lights of the lanes out of the city turn green as the page scrolls. On the photo of the charging taxi the number plate is blurred, and the agency's watermark is cropped from both photos of Besat Terminal, so the credits on the page have to stay.

| Where | What it shows | Photographer | Licence |
| --- | --- | --- | --- |
| Hero, share pictures | Milad Tower, Tehran | [Majid Masajedi](https://unsplash.com/photos/time-lapse-photography-of-city-road-during-night-time-Kra8K-sy8ms) | [Unsplash](https://unsplash.com/license) |
| About | An expressway in Tehran | [omid roshan](https://unsplash.com/photos/cars-on-road-during-daytime-oiG9WoL0mFU) | Unsplash |
| Fast charging | Besat Terminal, Tehran | [Seyed Javad Mirhosseini, Tehran Picture Agency](https://commons.wikimedia.org/wiki/File:%D8%A7%DB%8C%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%B4%D8%A7%D8%B1%DA%98_%D8%AE%D9%88%D8%AF%D8%B1%D9%88%D9%87%D8%A7%DB%8C_%D8%A8%D8%B1%D9%82%DB%8C_%D9%BE%D8%A7%DB%8C%D8%A7%D9%86%D9%87_%D8%A8%D8%B9%D8%AB%D8%AA3.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Home charging | Tehran at night | [Soroosh Dastmalchian](https://unsplash.com/photos/a-city-at-night-byCxpoiPuvw) | Unsplash |
| Public charging | Persian Gulf Freeway, Tehran–Qom | [Mahdi Kalhor](https://commons.wikimedia.org/wiki/File:Luminous_snake,_Qum-Tehran_Exp_%D9%85%D8%A7%D8%B1%D8%AE%D9%88%D8%B4_%D8%AE%D8%B7_%D9%88%D8%AE%D8%A7%D9%84%D8%8C_%D8%A7%D8%AA%D9%88%D8%A8%D8%A7%D9%86_%D8%AE%D9%84%DB%8C%D8%AC_%D9%81%D8%A7%D8%B1%D8%B3%D8%8C_%D8%A8%D8%B2%D8%B1%DA%AF%D8%B1%D8%A7%D9%87_%D9%82%D9%85-%D8%AA%D9%87%D8%B1%D8%A7%D9%86_-_panoramio.jpg) | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| Trips | A desert road in Iran | [Mohammad Alizade](https://unsplash.com/photos/a-road-in-the-desert-uEQVgV2z2ZE) | Unsplash |
| Charging app, find a station | Tehran at night | [Adrin Alinejad](https://unsplash.com/photos/a-city-street-filled-with-lots-of-traffic-at-night-hlUbpOcvr0M) | Unsplash |
| Plug in and charge | An electric taxi at Besat Terminal, Tehran | [Seyed Javad Mirhosseini, Tehran Picture Agency](https://commons.wikimedia.org/wiki/File:%D8%A7%DB%8C%D8%B3%D8%AA%DA%AF%D8%A7%D9%87_%D8%B4%D8%A7%D8%B1%DA%98_%D8%AE%D9%88%D8%AF%D8%B1%D9%88%D9%87%D8%A7%DB%8C_%D8%A8%D8%B1%D9%82%DB%8C_%D9%BE%D8%A7%DB%8C%D8%A7%D9%86%D9%87_%D8%A8%D8%B9%D8%AB%D8%AA8.jpg) | CC BY 4.0 |
| Pay and drive away | The road near Firuzkuh | [abolfazl babaei](https://unsplash.com/photos/a-car-drives-on-a-road-towards-distant-mountains-sLXbbTYteNE) | Unsplash |
| Closing | Khaju Bridge, Isfahan | [Behnam Usefi](https://unsplash.com/photos/a-large-building-with-many-lights-HAo2esbjuVY) | Unsplash |

**Stations:** positions, plugs and most addresses come from [Open Charge Map](https://openchargemap.org) and its contributors ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The addresses were compared with other lists, reworded and translated. Stations that it does not have come from announcements by the operators and the cities, news reports, drivers' lists and the list of MVM. Each station names its sources in its file.

**Maps and roads:** streets, freeways and names from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap contributors. The lines in `highways.ts` and the distances in `trips.ts` are derived from it and are available under the [ODbL](https://opendatacommons.org/licenses/odbl/1-0/). Borders and coasts from [Natural Earth](https://www.naturalearthdata.com) (public domain). Terrain and the heights of the roads from [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/): SRTM and GMTED2010 courtesy of the U.S. Geological Survey, ETOPO1 courtesy of NOAA. The page has to keep its line under the map that names OpenStreetMap and Open Charge Map.

**Cars:** batteries, ranges and charging times as given for the Iranian market.

| Car | Pages |
| --- | --- |
| Dongfeng E70 | [Gadget News](https://gadgetnews.net/1037699/dongfeng-e70-iran-khodro-taxi/), [Khodro45](https://khodro45.com/mag/dongfeng-e70) |
| Luna GRE | [Gadget News](https://gadgetnews.net/859867/iran-khodro-luna-gre-specs-cataloge/) |
| KMC EJ7 | [Bama](https://bama.ir/car-reviews/kmc/ej7-specs-1475-plus), [Gadget News](https://gadgetnews.net/938012/optional-version-electric-car-kmc-ej7-kerman-motor/) |
| Fownix FX EV | [Zoomit](https://www.zoomit.ir/product/fownix-fx-ev/), [Bama](https://bama.ir/car-reviews/fownix/fxev-specs-1532-kw150), [Digiato](https://digiato.com/introduction-review-of-car/close-look-at-fownix-fx-ev-newest-electric-car-in-the-country) |
| Honda e:NS1 | [Gadget News](https://gadgetnews.net/1175255/honda-ens1-spec-amenities-price-electric-crossover-iranian-market/), [Bama](https://bama.ir/car-reviews/honda/ens1-specs-1525-150kwh) |
| Audi Q4 e-tron | [Bama](https://bama.ir/news/18061/audi-q4-etron-in-the-chinese-market), [Bama](https://bama.ir/car-reviews/audi/q4etron-specs-1607-40) |
| Avatr 11 | [Bama](https://bama.ir/car-reviews/avatr/11ev-specs-1552-425kw), [Hamrah Mechanic](https://www.hamrah-mechanic.com/mag/avatr-11-ev-spec-features-review/) |

**Paying and help:** what the page says about Sharinet, the app of the MAPNA stations, comes from its page on [Cafe Bazaar](https://cafebazaar.ir/app/com.emapna.chargerApplication), [Bama](https://bama.ir/news/23921/) and [Digiato](https://digiato.com/car-news/digiatos-interview-with-mapna-managers). The numbers for the road come from [Kojaro](https://www.kojaro.com/wiki-travel-training/191121-emergency-numbers-travel/).

**Fonts:** [Estedad](https://github.com/aminabedi68/Estedad) by Amin Abedi for Persian and [Overused Grotesk](https://github.com/RandomMaerks/Overused-Grotesk) by Bao Nguyen for English, both under the SIL Open Font License 1.1. The copies here keep only the characters that the page needs, and Overused Grotesk is rescaled to match the design. The licences are in `src/app/fonts/`.

**Icons:** [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0).
