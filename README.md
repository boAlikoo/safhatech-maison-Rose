# Maison Rose | Safhatech Service & Appointment Demo

A bilingual React JavaScript, Vite, Tailwind CSS and Lucide site built from the Safhatech Service & Appointment master. The app has a categorized service menu, staff profiles, offers, weekly Beirut-time hours, USD/LBP prices and a local appointment request preview. The approved reference lives in `../Design-References/`.

```sh
npm ci
npm run dev
npm run validate
npm test
npm run lint
npm run build
npm run preview
```

Edit business data in `src/data/`, EN/AR copy in `src/locales/`, and local photographs and fonts under `public/`. See the [customization guide](CUSTOMIZATION_GUIDE.md) for schema and client duplication examples.

The visual design lives in `src/maison.css`. Its "Couture layer" adds the arched team portraits, lilac hover washes, the animated category underline and the hero, scroll and dialog motion. `src/hooks/useReveal.js` adds scroll reveals. Visitors who prefer reduced motion get a static page.

This demo uses fictional profiles and blank contact destinations. The form prepares a request that can be copied. It has no backend, appointment inventory or automatic confirmation. On a live configuration, a guest can continue to the salon’s verified WhatsApp and choose whether to send the draft.

## Photo credits

The demo photos are from Unsplash under the [Unsplash License](https://unsplash.com/license). They were cropped and converted to WebP. The people shown are models and are not the fictional staff named on the page. For a real client, replace them with the salon's own photos.

| File | Photographer | Photo |
| --- | --- | --- |
| `hero.webp` | Valeria Lendel | [unsplash.com/photos/0b_7r_dNjFs](https://unsplash.com/photos/0b_7r_dNjFs) |
| `salon.webp` | Daniel | [unsplash.com/photos/KMvUcGanzPc](https://unsplash.com/photos/KMvUcGanzPc) |
| `lina.webp` | Yehor Milohrodskyi | [unsplash.com/photos/CKPvvvmN4Fw](https://unsplash.com/photos/CKPvvvmN4Fw) |
| `rania.webp` | Kasia Mizera | [unsplash.com/photos/JHVkmsg_Y3k](https://unsplash.com/photos/JHVkmsg_Y3k) |
| `color.webp` | Ramón Benitez | [unsplash.com/photos/netaAK35IUc](https://unsplash.com/photos/netaAK35IUc) |
| `nails.webp` | Kevin Kevin | [unsplash.com/photos/WIo3zAWqUeQ](https://unsplash.com/photos/WIo3zAWqUeQ) |

Fonts: Cormorant Garamond, Commissioner and Readex Pro, self-hosted under the SIL Open Font License (license files in `public/fonts/`).

## Deployment

When authorized to deploy, set the project root to this folder, install with `npm ci`, build with `npm run build`, and serve `dist`. There are no environment variables or client-side routes to rewrite.
