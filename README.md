# voltera

![Voltera: Charge Smarter. Drive Further.](src/app/en/opengraph-image.jpg)

Landing page for Voltera, a fictional EV-charging brand, for desktop, tablet and phone. The look comes from a [design concept by Ikbal Mahmud (@uiuxikbal)](https://www.instagram.com/p/DhIU-UAIGUA/). The page turns it into one charging session: as you scroll, power runs from the charger through the cable into the car, and the battery in the header fills up.

The page is in Persian at `/`, read from right to left, and in English at `/en`.

Built with Next.js 16, React 19, Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com) (sheet and button) and [Radix UI](https://www.radix-ui.com) (slider).

## What visitors can do

- **Follow the charge.** The camera travels along the cable to the plug, the car's charge lights come on one after another, and a phone goes through finding a station, charging and paying.
- **Open a service** by resting the mouse on its panel, or with a click, a tap or the keyboard.
- **Find a station.** 104 real charging stations in Tehran, Mashhad, Isfahan, Karaj and Shiraz, with addresses. Visitors open a city and the map flies in, or they search all five, show only the fast ones or sort by distance. Their location stays in the browser.
- **Work out a stop.** Pick a battery size and a charger, drag the battery, and read the time and energy.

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
| A charging station | The file of its city in `src/content/stations/` |
| A section | `src/components/sections/` |
| Colours and type sizes | `src/app/globals.css` |
| What moves with the scroll | `src/app/scenes.css`, driven by `src/components/scene.tsx` |
| How the calculator estimates a charge | `src/lib/charge.ts` |
| Photos and maps | `src/assets/photos/` and `src/assets/maps/` |

Both languages share every component, and TypeScript reports a text that one of them lacks. A station needs only one entry: the list, the search and the pin on the map all come from it. The pin is placed by latitude and longitude, so it has to lie inside the area of its city in `src/content/stations/maps.ts`.

## Before it goes live

- **No prices.** The page deliberately shows none, neither in the plans nor on the phone.
- **Placeholder content.** The phone number and the New York address are examples from the design. The charge shown on the phone is made up.
- **The stations belong to other networks,** such as MAPNA, not to Voltera, and the page says so. They were compiled in December 2026 from data that was last checked in February 2026, and the list is not complete. Check it again before you rely on it.
- **The calculator is a rough estimate.** It assumes that 80% of a charger's rated power reaches the car and that charging slows down above 80%. Check it against your own chargers.
- **Newsletter.** The form checks the address but does not send it anywhere, and tells the visitor so. Connect it in `src/components/newsletter-form.tsx`.
- **Links without a page.** Links with `href: null` in `fa.ts` and `en.ts` show as plain text or a plain icon until you give them an address.
- **Your domain.** Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so social previews use the right address. On Vercel the project's production domain is used if you leave it out.

## Credits

**Design concept:** [Ikbal Mahmud](https://www.instagram.com/p/DhIU-UAIGUA/). The logo, the look, the order of the sections and most of the copy follow their published concept. The scroll-driven flow, the station finder, the calculator and the Persian version were added here.

**Photos:** from Unsplash, under the [Unsplash License](https://unsplash.com/license). They are cropped and colour-graded. The makers' logos on the chargers are replaced with the Voltera mark, and the phone shows a drawn app screen.

| Where | Photographer |
| --- | --- |
| Hero | [JUICE](https://unsplash.com/photos/a-white-car-plugged-in-to-a-charging-station-JkTjKEVcckg) |
| Who we are | [JUICE](https://unsplash.com/photos/a-parking-meter-on-the-side-of-the-road-FVAf4ZYaEZs) |
| Fast EV Charging | [go-e](https://unsplash.com/photos/someone-is-plugging-in-an-electric-car-to-charge-4uIHG_JKbmY) |
| Home Charging | [JUICE](https://unsplash.com/photos/a-white-car-plugged-in-to-a-charging-station-o9hnx6D75rQ) |
| Public Charging | [JUICE](https://unsplash.com/photos/an-electric-car-plugged-in-to-a-charging-station-H55LUaHvElo) |
| Smart Charging App | [JUICE](https://unsplash.com/photos/a-woman-holding-a-smart-phone-in-front-of-a-car-Ll7nC2NS5Gs) |
| Why choose us | [Andreas Conrad](https://unsplash.com/photos/white-electric-car-charging-at-port-5aPYtZl0SH8) |
| Find Your Station | [Vitaly Gariev](https://unsplash.com/photos/woman-smiling-while-looking-at-her-smartphone-NtFfR3xULbQ) |
| Plug In & Charge | [CHUTTERSNAP](https://unsplash.com/photos/electric-vehicle-charging-cable-plugged-into-car-xJLsHl0hIik) |
| Pay & Drive Away | [why kei](https://unsplash.com/photos/man-driving-a-car-wearing-wrist-watch-8e2gal_GIE8) |
| Ready to Power Your Next Journey? | [JUICE](https://unsplash.com/photos/an-electric-car-plugged-in-to-a-charging-station-sSbjA5NUn64) |

**Stations:** positions, plugs and most addresses come from [Open Charge Map](https://openchargemap.org) and its contributors ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)). The addresses were compared with other lists, reworded and translated. Stations that it does not have come from announcements by the operators and the cities.

**Maps:** streets, highways and names from [OpenStreetMap](https://www.openstreetmap.org/copyright), © OpenStreetMap contributors (ODbL). Borders and coasts from [Natural Earth](https://www.naturalearthdata.com) (public domain). Terrain from [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/): SRTM and GMTED2010 courtesy of the U.S. Geological Survey, ETOPO1 courtesy of NOAA. The page has to keep its line under the map that names OpenStreetMap and Open Charge Map.

**Fonts:** [Estedad](https://github.com/aminabedi68/Estedad) by Amin Abedi for Persian and [Overused Grotesk](https://github.com/RandomMaerks/Overused-Grotesk) by Bao Nguyen for English, both under the SIL Open Font License 1.1. The copies here keep only the characters that the page needs, and Overused Grotesk is rescaled to match the design. The licences are in `src/app/fonts/`.

**Icons:** [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0).
