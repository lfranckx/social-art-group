/* URL helpers so links stay consistent everywhere. */
export const catSlug = (d) => d.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export const artistUrl = (a) => `/artists/${catSlug(a.discipline)}/${a.slug}`;
