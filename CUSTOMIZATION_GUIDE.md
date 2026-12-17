# Customize Maison Rose

Duplicate this `Source-Code` directory for the client, leaving out `dist`, `node_modules`, and any Git metadata. Give each client a unique `id` in `src/data/business.json` to namespace language and currency preferences. Appointment form details remain in memory until the visitor copies or explicitly opens the draft.

| File | What to edit |
| --- | --- |
| `src/data/business.json` | Bilingual salon and wordmark names, signature, address, contact, timezone, demo flag, hero and optional `storefront` image |
| `src/data/services.json` | Services with bilingual name, description and optional category, integer-cent price, duration in minutes, order and enabled flag |
| `src/data/barbers.json` | Specialists, bilingual role and bio, portrait, optional specialties, years and supported `serviceIds`. Keep the inherited filename |
| `src/data/offers.json` | Bilingual offer text, linked service, integer-cent prices, optional image and dates, display order, and enabled flag |
| `src/data/hours.json` | Seven days of opening intervals, starting on Sunday, and exceptional closure dates |
| `src/data/settings.json` | Default language and currency, LBP rate, booking interval, advance window, feature switches |
| `src/data/gallery.json` | Optional gallery photos and bilingual alt text. Enable `features.gallery` to show it |
| `src/data/theme.json` | Brand and neutral colors. Keep the existing keys. `surface` is lilac, `bronze` is violet, `cream` is main text and `canvas` is the page background in this edition |
| `src/locales/en.json`, `src/locales/ar.json` | UI and appointment request copy. Keep the same keys in both files |
| `public/images/`, `public/fonts/`, `public/favicon.svg`, `index.html` | WebP photos, fonts and licenses, favicon and default page metadata |

## Services, specialists and offers

A service starts with an ID such as `"manicure"`, `"category": {"en":"Nails","ar":"الأظافر"}`, `"priceCents":2500`, `"duration":35`, `"enabled":true`, and an integer `order`. Keep names and descriptions bilingual. Use the same translated category values on each service in that group. A USD price of 25 is written as 2500. The LBP price uses the exchange rate in `settings.json`.

A specialist with `"serviceIds":["manicure","pedicure"]` is only eligible for those services. Omit that field to allow all services. Staff and offers can be removed, disabled or added without layout edits. The form preselects the only eligible specialist when there is one.

An offer uses its linked `serviceId` for appointment duration and eligible specialists. Set `priceCents` to the promotional price, such as 6000, and set `originalPriceCents` to the current regular service price, such as 7500. Update both files if the regular price changes. The offer panel shows percentage savings only when the original price still matches the service. Optional `startsOn` and `endsOn` are inclusive Beirut-local dates in `YYYY-MM-DD`.

## Hours, photos and contact

For a day open from 10 AM to 8 PM, enter `[{"opens":"10:00","closes":"20:00"}]`. Use an empty array for a weekly closed day, and list holidays in `closures`. The venue status and available request times use the configured timezone, hours and closures. The booking interval controls suggested start times, and the service duration must fit inside an opening interval.

Use permission-cleared local WebP images, e.g. `/images/lina.webp`, and descriptive bilingual alt text for the hero, interior and optional gallery. Replace the favicon and update static metadata for the client. `npm run validate` fails if a referenced image file is missing.

| File | Size to supply | Where it appears |
| --- | --- | --- |
| `hero.webp` | 2400 × 1200 (2:1) | Right side of the hero, beside the lilac panel. Keep the face near the middle of the frame and avoid text, because the photo is mirrored in Arabic |
| `salon.webp` | 1800 × 600 (3:1) | Wide strip under the team. Keep key content in the middle band |
| Specialist portraits | 800 × 800 (1:1) | Team profiles. Supply square images. Non-square files change the layout |
| Offer images | 1280 × 720 (16:9) | Offer cards. Phones crop the image to about 4:3, so keep the subject centered |

On phones the lilac panel covers part of the hero photo. The mobile crop is `object-position` on `.hero > img` in `src/maison.css`. Adjust its first value if a new photo's subject sits elsewhere. Aim for roughly 50–200 KB per image.

## Theme and typography

`src/data/theme.json` holds the palette: powder lilac `surface` (#DCD5F1), deep violet `bronze` (#544181), ink charcoal `ink` and `cream` (#22212C), and porcelain `canvas` (#F9FAFC). English headings, the wordmark and specialist names use Cormorant Garamond. Body text uses Commissioner, and Arabic uses Readex Pro. All three are self-hosted in `public/fonts/` with their OFL licenses and declared at the top of `src/maison.css`. Arabic headlines have their own smaller size rule there. The hero has one short entrance animation, which is skipped when the visitor prefers reduced motion.

On phones and tablets, the header has no booking button. The hero button is the booking CTA until it scrolls away. A bottom booking dock then appears, and it hides again while the appointment form is on screen. On wide screens, the header button replaces the dock.

Keep `business.demo` true and contact destinations blank in public demos. For a real salon, verify the WhatsApp and phone numbers (international digits only), and add approved Instagram and Maps URLs as applicable. Then set `demo` to false. The guest sees a request preview before continuing to WhatsApp. Appointment requests still require confirmation from the salon.

Run `npm run validate`, `npm test`, `npm run lint` and `npm run build` after changes. Keep the shared booking functions in `src/utils/` intact for ordinary client customization, and adapt demo-only data assertions when replacing the catalog.
