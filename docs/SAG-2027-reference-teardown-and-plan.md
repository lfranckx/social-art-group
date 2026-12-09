# SAG 2027 Site: A-Frame Teardown and Build Plan

Reference: https://www.a-frameagency.com (inspected Dec 9, 2026, desktop 1440px and mobile 390px)
Source: Dec 2 call with Maria and Marlene, and Lachlan's go-ahead

---

## Part 1: A-Frame teardown

### Stack (from the live bundles)
- **Framework:** Next.js App Router on Vercel
- **CMS:** Sanity, with images served from cdn.sanity.io
- **UI library:** Chakra UI with Emotion
- **Video:** Vimeo player embeds
- **Analytics:** GA4
- **Images:** turned greyscale on the homepage through the image URL (`sat=-100`). Artist portfolios stay in full colour.
- **Fonts:** Didot for display text and Avenir for body text, both self-hosted through next/font
- **Base colours:** black `#000`, white `#fff`, and grey `#424242` on the agency page
- **Page change:** the body background fades over 0.3s with `cubic-bezier(.455,.03,.515,.955)` (dark homepage → white roster → grey agency page)
- **Scroll library:** no Lenis or GSAP. Scrolling is native, with `scroll-behavior: smooth`.

### The signature scroll effect (measured)
Every image on the homepage sits in a wrapper whose opacity, scale and position follow its place in the viewport:

| Image position | Opacity | Scale | Translate |
|---|---|---|---|
| Below the viewport | 0 | 0.85 | Offset (a different x/y for each image) |
| Entering | rising (0.2, 0.33…) | 0.95 → 0.98 | Drifting towards its resting spot |
| Centre of the viewport | **0.8 (peak, never fully 1)** | 1.0 | At rest |
| Leaving at the top | falling (0.57, 0.46…) | 0.97 → 0.85 | Drifting away |

- This is tied directly to scroll position, not triggered once, so it rewinds when you scroll back up.
- Images sit in a loose, scattered layout: two or three per screen, different sizes, staggered left and right. Some are wide landscapes and most are portraits. Lots of black space between them.
- The result is an editorial collage where each photo surfaces into focus and then sinks away.
- **To match it:** use Framer Motion's `useScroll({ target, offset: ["start end","end start"] })` with `useTransform` to map progress [0, .5, 1] to opacity [0, .8, 0], scale [.85, 1, .85] and x/y [offset, 0, -offset]. Framer Motion is already in our repo.

### Global chrome
- **Header (homepage):** hamburger at top left (thin 3-line icon) and Instagram icon at top right. Both are fixed and white over the media. No logo in the header because the hero carries the wordmark.
- **Header (inner pages):** round black "A" monogram, then the hamburger, then a lowercase letter-spaced breadcrumb (e.g. `artists us / hair / adir abergel`). On artist pages the right side has `instagram / enquire`.
- **Menu overlay:** a white full-screen panel.
  - Left: a vertical list (`artists`, `agency`, `partnerships`), each with a short dash after it.
  - Centre: a greyscale image with the large black wordmark over it.
  - Close is an "X" in place of the hamburger, and the Instagram icon stays at the top.
- **Footer (all pages):** round "A" monogram, then three columns:
  - GENERAL email, LONDON email and INSTAGRAM handle
  - LA address and phone
  - London address and phone

  Small uppercase letter-spaced labels with small body text. Generous empty space above.
- **Typography:**
  - Headings use uppercase Didot with wide letter-spacing, about 40–60px.
  - Navigation and labels are lowercase Avenir at about 11px with about 0.15em letter-spacing.
  - Body copy is Avenir at about 14–16px.

### Homepage (in scroll order, about 16,000px tall)
1. **Hero:** full-screen looping Vimeo reel, greyscale, with the large wordmark and "AGENCY" centred over it.
2. **Artists block:** an image inside a frame with "ARTISTS" above and "US | EUROPE" below in large Didot. Each region is a link.
3. **Collage:** about 10 scattered greyscale images with the scroll effect. A couple carry faint client watermarks, e.g. "FRANKIES BIKINIS".
4. **Four story blocks:** "Who We Are", "Our Mission", "How We Work" and "Where We're Going".
   - Each is a narrow portrait card with the title in white Didot laid over the image.
   - Below it are one sentence of body text, a thin rule, and a small "READ MORE" link to `/agency#anchor`.
   - Collage images sit around each block.
5. **Locations line:** "LOS ANGELES | NEW YORK | EUROPE | NASHVILLE" in large grey Didot, then two wide landscape images.
6. **Footer**

### Roster page (`/artists/us`, white background)
- The left column is a sticky category list: `hair`, `makeup`, `stylist`, `grooming`, `manicurist`, `color`, `special bookings`.
  - The active item is dark with a long dash. The others are pale grey with a short dash.
- Names sit to the right in plain lowercase Avenir, in columns of about 16 rows.
- Every category runs side by side in **one long horizontal strip**. The current category is dark and its neighbours are faded grey and clipped at the edge.
- Clicking a category slides the strip sideways. The URL hash changes (`#hair`, `#stylist`).
- **Hover:** the name gets an underline. No image preview.
- An artist can appear under more than one category (e.g. Kylee Heath under hair and grooming). The URL is `/artists/{region}/{category}/{slug}`.

### Artist page (`/artists/us/hair/adir-abergel`, white background)
- **Hero:** a full-screen greyscale portrait with the name in large white Didot. The header changes to the inner-page version.
- **Header right side:** `instagram / enquire`. Hovering "enquire" shows a small dropdown with `bookings` and `partnerships` mailto links. Each artist has its own booking contact.
- **Body:**
  - A sticky left side nav: `editorial`, `advertising`, `red carpet`, `video`, `biography`.
  - It's a scroll-spy: the active item is bold with a long dash.
  - Clicking an item smooth-scrolls to its section.
- **Sections:** all sections are stacked on one long page (about 23,000px). They are not tabs.
  - **Editorial, Advertising, Red Carpet:** a 5-column image grid. Image heights vary by aspect ratio, so the row heights are uneven. Full colour.
  - **Video:** a 2-column grid of Vimeo thumbnails, each with the title in uppercase over a darkened frame. It plays inline.
  - **Biography:** a single narrow text column with italic publication names.
- Each section has a "Show less" collapse button and a visually hidden H2 for SEO.
- **No lightbox.** Clicking an image does nothing.
- **Mobile:** the hero stays full-screen with the name centred. The side nav collapses and the grid drops to 2 columns.

### Agency page (`/agency`, grey `#424242` background)
- Four sections, each with the portrait card and Didot title on the left and two paragraphs of body copy on the right, separated by thin rules.
- The anchors match the homepage "READ MORE" links.

### Also on the site
- `/partnerships` in the menu
- `/artists/europe`, which uses the same roster template
- OG and Twitter meta on every page
- `theme-color #000`

---

## Part 2: How SAG differs

| A-Frame | SAG |
|---|---|
| About 150 artists in 2 regions | About 25 artists, one roster. No region level. |
| Categories: hair, makeup, stylist… | SAG disciplines: hair, color, makeup, barbering, education. **Confirm with SAG.** |
| Sections: editorial, advertising, red carpet, video, biography | **Biography first** (per the call), then commercial, editorial, red carpet, video and social |
| Hundreds of images per artist | **2–6 works per artist**, and sparse categories are fine (call notes). Hide empty sections. |
| No Social section | **Social:** 2–3 top Instagram or TikTok posts per artist, shown as link-out cards. How to feature them is still open. |
| Mailto "enquire" | CTA at the bottom of each artist page that links into our existing **InquiryForm** (EmailJS plus the media kit upload API) |
| Homepage brand blocks | Keep services, who they are, and a partner logos section. The mission block is probably cut, per the call. |
| Brands vs artists | The homepage has to send **brands** and **artists** to the right place. This is an open question from the call. |
| Didot and Avenir, black and white | Use SAG's new "luxe" deck (still waiting on it). Until then, use a neutral black-and-white placeholder theme with CSS variables so we can swap the colours later. |

---

## Part 3: Build plan, continuing the current repo

**The repo today:** Vite with React 19, react-router 7, framer-motion, lenis and EmailJS, deployed on Vercel. There's **uncommitted work in progress** on top of commit `945b149`:
- `/artists` and `/artists/:slug` pages
- `data/artists.js` with 24 placeholder artists
- `motion/Reveal.jsx`
- `SmoothScroll` (Lenis)
- `FeaturedArtists` and `Partners`

It builds cleanly. First step: commit it to a `sag-2027` branch so we have a baseline.

**Stack decision:** stay on Vite and React. We don't need Next or Sanity at 25 artists. Content lives in `src/data/artists.js` and `public/artists/{slug}/`.
- **Trade-off:** SPA pages are weaker for artist-name SEO and link previews.
- **Mitigation:** add `vite-plugin-prerender` (or `vite-react-ssg`) to prerender every route at build time, and `react-helmet-async` for per-page meta.
- If SAG wants to edit artists themselves, add Sanity later. The data shape below maps one-to-one.

**Packages to add:**
- `react-helmet-async` for meta tags
- `vite-react-ssg` or a prerender plugin
- `@vimeo/player` (or `react-player`) for video
- `clsx`

We already have `framer-motion` and `lenis`. Lenis is an upgrade over A-Frame's native scrolling, but we keep it so motion values stay smooth.

### Routes
```
/                       Home
/artists                Roster (category strip)
/artists/:category/:slug  Artist page   (redirect old /artists/:slug)
/agency                 Who we are / services (anchors)
/partnerships           Brands: services + partner logos + inquiry
/contact or #inquire    Existing InquiryForm
```

### Data model (`src/data/artists.js`)
```js
{
  slug, name, categories: ["hair","color"], instagram, tiktok,
  bookingEmail, hero: "/artists/slug/hero.jpg", headline,
  bio: ["para", "para"],
  commercial: [{src, alt, w, h}], editorial: [...], redCarpet: [...],
  video: [{vimeoId | src, title, poster}],
  social: [{platform:"instagram", url, thumb, caption}],
}
```
Each section renders only if it has items. The side nav is built from the sections that exist.

### Components
| Component | Built from A-Frame behaviour |
|---|---|
| `ScrollFocus` | Core wrapper. `useScroll` and `useTransform` map scroll to opacity 0→.8→0, scale .85→1→.85 and an x/y drift (per-item `drift` prop). Turns off with `prefers-reduced-motion`. |
| `Collage` | Absolutely positioned scattered layout with preset slot positions (size, left %, top offset), so any number of images can fill it. |
| `Header` | Two variants (home and inner). Fixed. Hamburger, breadcrumb, right-side actions, and the enquire dropdown. |
| `MenuOverlay` | Full-screen white panel. Framer `AnimatePresence` fades it in. Link list with dashes, image and wordmark. Locks scroll through Lenis. |
| `PageTheme` | Sets the body background per route (black, white or grey) with a 0.3s transition. |
| `HomeHero` | Looping muted MP4. We already have `SAG_Site_Video.mp4` (18.5MB, needs compressing to <4MB and a poster image). Wordmark over the video. |
| `StoryBlock` | Portrait card with the title over it, a short paragraph, a rule and READ MORE. |
| `RosterStrip` | Sticky category list on the left. All categories in one horizontal track, translated by `motion` to the active one. Hash sync. |
| `ArtistHero` | Full-screen image with the name. Fine to add a slight scale-down on scroll. |
| `SideNav` | Sticky scroll-spy. Already started in `ArtistPage.jsx`. Restyle to match the dash treatment. |
| `PortfolioGrid` | Masonry-style 5/3/2-column grid (CSS columns) with fade-up on enter and "show less". |
| `VideoGrid` | 2-column grid. Poster with title, click to play the Vimeo or MP4 inline. |
| `SocialCards` | 2–3 cards with thumbnail, platform icon and caption that link out. This avoids downloading reels. |
| `ArtistCTA` | Section at the bottom ("Book {name}") that opens the existing InquiryForm with the artist's name pre-filled. |
| `Footer` | Monogram plus three columns. Reuse Contact data. |

### Build order
1. **Baseline:** commit the work in progress on a `sag-2027` branch. Add design tokens (CSS variables for colours and two placeholder font slots) and `PageTheme`.
2. **Motion core:** `ScrollFocus` and `Collage`. Test on the homepage with the current talent images.
3. **Chrome:** Header variants, MenuOverlay and Footer.
4. **Homepage:** Hero video, Artists block, Collage, Story blocks (who we are, services, partners) and locations or CTA.
5. **Roster:** RosterStrip with categories from the data.
6. **Artist page:** hero, side nav, Biography, Commercial, Editorial, Red Carpet, Video, Social and CTA. Use placeholders from picsum or local greys at the real aspect ratios.
7. **Agency and Partnerships pages**, then wire up the InquiryForm.
8. **SEO and performance:** prerender, Helmet meta and OG image, Person/Organization JSON-LD, lazy images with `width`/`height`, `srcset` from a sharp script, and a video poster.
9. **QA:** mobile, Safari, reduced motion and Lighthouse. Then a Vercel preview link for SAG.

### What we need from SAG (keeps blocking)
- The artist list (about 25) with categories, hero shots, 2–6 works each, bios, socials and booking emails
- The new luxe deck: fonts, palette, logo and wordmark
- Homepage paths for brands vs artists, and whether the mission block stays
- Partner logos and services copy
- Whether we can embed reels or should link out to them. Default: link-out cards.

### Notes
- Don't copy A-Frame's assets, copy or wordmark. We take the layout and motion patterns, and everything else is SAG branding.
- With only 2–6 works per artist, a 5-column grid looks thin. Use 3 columns with larger images for SAG and let sparse sections breathe.

---

## Part 4: SAG branding (from socialartgroup.com) and ways to beat the A-Frame reference

### Brand tokens to carry over
- **Background:** `#000` (the live site is dark)
- **Text:** `#FFFFFF`
- **Warm neutrals:** `#D8C4B6` (primary), `#D2C5BB` (secondary), `#E9DCCB` (accent and links)
- **Type:** Nexa for headings and body, MuseoModerno already used for display accents
- **Buttons:** pill shape (50px radius)
- **Voice:** all lowercase, with a period after headings ("who we are.", "contact us.")
- **Taglines:** "where art meets strategy", "A new era of creative partnership is here."
- **Logo:** `Logo_White-Square` and `Logo_Black-Square` are already in the repo
- These are provisional until the new "luxe" deck arrives. Keep them all as CSS variables.

### Ways to beat A-Frame (SAG-specific)
1. **Warm duotone in place of greyscale:** treat collage images in a black→taupe duotone (`#D8C4B6`) with a CSS filter or a pre-processed sharp pass. It reads as SAG's own look instead of copying A-Frame's black and white. Portfolios stay in full colour, as on A-Frame.
2. **Split homepage for two audiences:** a hero toggle or two doors, "i'm a brand" and "i'm an artist". This settles the open question from the call. Each path leads to its own services slice and its own preset in the inquiry form, which already has Creator/Artist and Brand options.
3. **Hover previews on the roster:** A-Frame only underlines the name. Show a floating duotone portrait that follows the cursor on hover. On mobile, a thumbnail list.
4. **Discipline filter with counts** (hair 8, color 5…), with A-Frame's horizontal strip kept for the animation.
5. **Image lightbox:** A-Frame has none. Add a full-screen viewer with swipe, keyboard controls and credit captions (photographer, publication), which matters to brands vetting artists.
6. **Credits on works:** an optional `client / publication / photographer` line under each image. It builds authority and gives AI search something to cite.
7. **Social proof section:** live follower counts or the "top content" cards with platform icons. SAG sells creator reach, which A-Frame doesn't show at all.
8. **Downloadable media kit per artist:** reuse the existing `api/upload-media-kit.js` Dropbox flow so a PDF one-sheet downloads from the artist page.
9. **Enquire carries context:** the artist CTA opens the inquiry form with the artist's name and type of booking pre-filled. That beats A-Frame's raw mailto, and every lead is tracked as a GA4 event.
10. **Next/previous artist:** a full-bleed "next artist" teaser at the bottom of each artist page keeps people browsing. A-Frame dead-ends at the footer.
11. **Page transitions:** add a short fade and slide between routes with `AnimatePresence`, on top of A-Frame's background colour fade.
12. **Partners marquee:** slow-scrolling partner logos in taupe at 60% opacity.
13. **Text reveals:** Didot-style headlines become Nexa or MuseoModerno lowercase with a line-by-line mask reveal (the `SplitText` component is already in `motion/Reveal.jsx`).

### Technical upgrades over A-Frame
- **SEO and AI search:**
  - prerendered routes
  - unique title and meta for each artist
  - Person schema for each artist (sameAs Instagram/TikTok)
  - Organization schema
  - breadcrumbs
  - sitemap.xml
  - A-Frame has none of this
- **Performance:**
  - AVIF/WebP with `srcset`
  - blur-up placeholders
  - the hero MP4 compressed from 18.5MB to 3–4MB with a poster image (the live site shows a black screen until it loads)
  - Vimeo or MP4 loaded only when clicked
- **Accessibility:**
  - `prefers-reduced-motion` turns off scroll transforms
  - focus states
  - menu traps focus
  - alt text from data
  - colour contrast checked on the taupe
- **Analytics:** GA4 events for artist views, enquire clicks, social clicks and form steps.
- **Content editing (phase 2):** the data shape is ready for Sanity if SAG wants to self-edit artists later.
