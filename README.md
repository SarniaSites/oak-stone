# Oak&Stone — website

First-draft one-page site for Oak&Stone, garden and mortar services in Guernsey. Plain HTML, Tailwind CSS v3 (compiled and committed) and a small vanilla JS file. No frameworks, no CDNs, all paths relative.

```
index.html            the home page (hero, intro + stone wall, services explorer, recent work, booking steps, reviews, contact)
thanks.html           shown after the quote form is sent
404.html              page not found
assets/css/styles.css compiled Tailwind (do not edit by hand; edit src/input.css)
assets/js/main.js     menu, hero entrance, header, wall build, services explorer, photo strip, lightbox, form checks
assets/fonts/         Zilla Slab 500/600 and Work Sans (variable), self-hosted, OFL licences included
images/brand/         logo: mark.svg, wordmark.svg, wordmark-light.svg (redrawn as clean SVG from the Facebook logo)
images/work/          job photos, each as name.webp (large) and name-sm.webp (800px)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         source CSS (fonts, components, motion)
tailwind.config.js    brand colours by role and fonts
sitemap.xml, robots.txt
_fb-pack/             the Facebook pack the site was built from (not published)
_shots/               desktop and mobile screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| ink | #15210c | text (from the logo lettering) |
| forest | #1c3410 | services band, footer (logo ring) |
| action | #3b6003 | buttons and links on light grounds (the green ampersand) |
| sprout | #b5cf7a | the same action on dark grounds, hero button, accents (leaf highlight) |
| limestone | #f3ece2 | page surface (lightest stone in the logo) |
| stone | #ddd1c3 | booking band, wall stones (logo stone) |
| olive | #585747 | drawn lines, stone outlines (logo stone course) |

Fonts: Zilla Slab (headings) and Work Sans (body). Logo redrawn as SVG: yes (the Facebook logo is a mock-up on a textured background).

## Editing

- Text: edit `index.html` (and `thanks.html` / `404.html`).
- Colours: `tailwind.config.js`, then `npm install && npm run build`.
- Add a work photo: save `name.webp` (about 1600px wide) and `name-sm.webp` (800px) in `images/work/`, then copy one `<figure>` block inside `#strip` in `index.html` and change the file names, `width`/`height`, `alt` and `data-cap` (the lightbox caption).
- Services explorer: each `<li class="svc-row" data-svc="...">` matches a `<figure data-for="...">` in the photo panel beside it (desktop). On phones the photo inside the row is shown instead.
- No opening hours in the pack, so there is no hours block. Add one in the contact section if the client wants it.

## Going live — checklist

- [ ] Replace the placeholder review cards with real reviews (first name + initial), or remove the section
- [ ] Remove or update the February 2027 wording and the 5% off labour offer once February bookings are full
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch main, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, `_next`
- [ ] Switch the form from the team's email to the client's and activate FormSubmit
- [ ] Confirm email (oakandstone23@gmail.com) and ask for a phone number to add (none in the pack, so the site uses email as the main action); get the client to sign off the services wording
- [ ] Assumptions: the photo captions describe what each photo appears to show; "Clearing and tidying" and the explorer photo pairings are our reading of the posts. The Facebook cover image is an illustration and was not used. Nothing was left out for being out of date.
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
