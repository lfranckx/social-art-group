# SAG 2027 starter kit: roster and artist pages

Drop these into the repo on the `sag-2027` branch, keeping the same paths.
Built on top of your current work (tokens, ScrollFocus, Collage, placeholders,
PageTheme, Menu, Header, Footer). No new npm packages needed.

## New files
| Path | What it does |
|---|---|
| src/lib/routes.js | `artistUrl(a)` gives `/artists/{discipline}/{slug}` |
| src/pages/ArtistsPage.jsx | Roster: sticky discipline list with counts, a horizontal sliding name strip, hash URLs (#hair), and a photo preview that follows the cursor |
| src/pages/ArtistPage.jsx | Puts the artist page together: hero, side nav, sections, CTA, next artist, lightbox |
| src/components/artist/ArtistHero.jsx | Full-screen portrait, name revealed word by word, slow zoom as you scroll |
| src/components/artist/SideNav.jsx | Sticky section nav that highlights the section in view (dash style); horizontal tabs on mobile |
| src/components/artist/PortfolioGrid.jsx | Masonry grid in 3/2/1 columns, fade-up on enter, show all/less, opens the lightbox |
| src/components/artist/Lightbox.jsx | Full-screen viewer: arrows, Esc, swipe, caption, counter |
| src/components/artist/VideoGrid.jsx | 2-column grid; poster first, plays inline on click (mp4, Vimeo, or a link out) |
| src/components/artist/SocialCards.jsx | Top content cards that link out to Instagram/TikTok |
| src/components/artist/ArtistCTA.jsx | "book {name}" and "brand partnership" buttons that go to the contact form with `?artist=slug&type=` |
| src/components/artist/NextArtist.jsx | Full-bleed teaser for the next artist |
| src/styles/roster.css, src/styles/artist-page.css | Styles, all using your tokens.css variables |

## Changed files
- **src/App.jsx:** new route `/artists/:category/:slug`. Old `/artists/:slug` links redirect to it.
- **src/components/FeaturedArtists.jsx:** links now use `artistUrl()`.
- **src/components/motion/Reveal.jsx:** **SplitText fix.** Each word was waiting to come into view on its own, but it sits hidden inside a clipped mask, so it never counts as on screen and stayed hidden. That's why headings didn't appear. The parent heading now triggers the animation, and the spaces between words are kept.

## Data shape (src/data/artists.js, already matches)
```js
portfolio: {
  commercial: [{ src, alt, caption? }],
  editorial:  [...],
  redCarpet:  [...],
  video:  [{ title, poster, src }  |  { title, poster, vimeoId }  |  { title, poster, url }],
  social: [...],
},
topContent: [{ platform, url, thumb, caption? }],
bio: ["para", "para"],
```
Empty sections hide automatically, and so do their side nav entries.

## Known follow-ups
1. **Header over the artist hero:** the light theme shows the black logo on the dark photo. Switch the header to the white variant until the hero has scrolled past.
2. **InquiryForm:** read `?artist=` and `?type=` from the URL to pre-fill the form (the CTA already sends them).
3. **Retire src/styles/artists.css:** it's still imported by Partners and FeaturedArtists and clashes with the new classes. `.sag-artist { padding: 0 }` in artist-page.css is a temporary override.
4. **Roster column width:** `--col` in roster.css and `COL` in ArtistsPage.jsx must match (380px).
5. **Video:** add placeholder video items to the data if you want to see that section. Right now it's hidden because the arrays are empty.
