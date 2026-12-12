# Oak&Stone — website

First-draft site for Oak&Stone (garden and mortar services, St Peter Port, Guernsey). Plain HTML, Tailwind CSS v3 compiled to one stylesheet, and a small vanilla JS file. No frameworks, no runtime CDNs.

```
index.html            the whole site (one page: hero, services, recent work, about/booking, quote form)
thanks.html           shown after the quote form is sent
404.html              not-found page
assets/css/styles.css compiled Tailwind (committed; rebuild with npm run build)
assets/js/main.js     menu, header, hero entrance, services tabs, line drawings, lightbox, form validation
assets/fonts/         Marcellus + Work Sans (woff2, self-hosted) and their OFL licences
images/brand/         logo.svg (badge), wordmark.svg / wordmark-light.svg (header), mark.svg (favicon source)
images/work/          job photos, each as name.webp (full) and name-sm.webp (800px)
images/               favicons, og-image.jpg (1200x630 share card), site.webmanifest
src/input.css         Tailwind source + component styles
tailwind.config.js    brand colours (named by role, with where each was sampled) and fonts
sitemap.xml, robots.txt
_fb-pack/             the Facebook source pack (not published: underscore folder)
_shots/               desktop and mobile screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| forest | `#15300d` | dark sections, footer, theme colour (logo ring and leaf) |
| action | `#4a7a06` | buttons and links only (the green ampersand in the logo) |
| sprout | `#b9d27a` | links and numbers on dark green |
| ink | `#131b0c` | body text (logo lettering) |
| stone | `#e6dccf` | the "Recent work" band, line drawings (stone background of the logo) |
| paper | `#f5efe6` | page background |

Fonts: **Marcellus** for headings (a Roman-capital serif close to the logo lettering) and **Work Sans** for body text. Both OFL, self-hosted.

The logo was supplied as a 3D-rendered image on a stone texture, so it was **redrawn as clean SVG** (same lettering style, layout and colours). Ask the client for their original logo file if they have one.

## Editing

- **Text:** edit `index.html` directly (and `thanks.html` / `404.html`).
- **Colours:** change them in `tailwind.config.js`, then `npm install && npm run build`.
- **Adding a work photo:** export it as `images/work/name.webp` (about 1600px on the long side) and `name-sm.webp` (800px), then copy one `<figure>` block inside `data-gallery` in `index.html` and change the file names, `width`/`height`, `alt` and `data-caption`. The lightbox picks it up automatically.
- **Services:** the two tabs ("Garden", "Stone and mortar") are plain lists in `index.html`; add or remove `<li>` rows. Keep the form's "What do you need?" options in step.
- **Hours / phone:** the pack had no phone number or opening hours, so the site uses email and the form. When the client gives a phone number, add a `tel:` Call button to the header, hero and mobile bar.
- **Introductory offer:** the "5% off labour" box in the About section is time-limited (first five February 2027 bookings). Remove it once it has gone.

## Going live — checklist

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap `https://sarniasites.github.io/oak-stone/` for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to the client's (`oakandstone23@gmail.com`?) and activate FormSubmit
- [ ] Get a phone number (and WhatsApp, if used) and add Call buttons; confirm the email
- [ ] Get the client to sign off the services wording and photo captions
- [ ] Remove the introductory offer after February 2027
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

### Assumptions and things left out

- No phone, hours, prices or reviews were in the pack, so none are shown. No testimonials or FAQ.
- The Facebook cover image is an illustration (not their work) so it was not used. Sideways and duplicate photos (img-001, img-008, img-009, img-010) were left out; img-006 was rotated upright.
- Service descriptions are drawn from the owner's posts; "Groundwork" comes from post 2. Gallery captions describe what each photo shows and should be checked with the owner.
- The "launching February 2027" wording will need updating once the business is trading.

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
