# voltera

![Voltera: Charge Smarter. Drive Further.](src/app/opengraph-image.jpg)

Landing page for Voltera, a fictional EV-charging brand. It rebuilds a [design concept by Ikbal Mahmud (@uiuxikbal)](https://www.instagram.com/p/DhIU-UAIGUA/) as a responsive page for desktop, tablet and phone.

Built with Next.js 16, React 19, Tailwind CSS 4 and [shadcn/ui](https://ui.shadcn.com) (accordion, sheet and button).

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
| Any text, price, link or map station | `src/content/site.ts` |
| A section | `src/components/sections/` |
| Colours, type sizes, motion | `src/app/globals.css` |
| Photos | `src/assets/photos/` |

Map stations are placed from their longitude and latitude, so adding one to `site.ts` is enough.

## Before it goes live

- **Placeholder content.** The prices, map stations, phone number and location are examples from the design.
- **Newsletter.** The form checks the address but does not send it anywhere, and tells the visitor so. Connect it in `src/components/newsletter-form.tsx`.
- **Links without a page.** Links with `href: null` in `site.ts` show as plain text or a plain icon until you give them an address.
- **Your domain.** Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so social previews use the right address. On Vercel the project's production domain is used if you leave it out.

## Credits

**Design:** [Ikbal Mahmud](https://www.instagram.com/p/DhIU-UAIGUA/). The layout, copy and logo follow their published concept.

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

**Font:** [Overused Grotesk](https://github.com/RandomMaerks/Overused-Grotesk) by Bao Nguyen, SIL Open Font License 1.1. The copy here keeps only the Latin characters and is rescaled to match the design. The licence is in `src/app/fonts/OFL.txt`.

**Map:** drawn from [Natural Earth](https://www.naturalearthdata.com) data (public domain).

**Icons:** [Lucide](https://lucide.dev) (ISC) and [Simple Icons](https://simpleicons.org) (CC0).
