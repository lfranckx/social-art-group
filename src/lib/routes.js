/* URL helpers so links stay consistent everywhere.
   Category slugs describe the role (what people search for), not the
   internal discipline name: /artists/hair-stylists/sonna-brado. */
const CAT = { hair: "hair-stylists", color: "hair-colorists", makeup: "makeup-artists", barbering: "barbers", education: "beauty-educators" };
export const catSlug = (d) => { const k = d.toLowerCase(); return CAT[k] || k.replace(/[^a-z0-9]+/g, "-"); };
export const artistUrl = (a) => `/artists/${catSlug(a.discipline)}/${a.slug}`;
export const BRANDS_PATH = "/brand-partnerships";
export const ARTISTS_PATH = "/artist-management";
