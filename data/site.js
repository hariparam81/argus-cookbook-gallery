// Public copy follows REQ-GAL-009 (G1-D7), with the public company name changed by the Human on 2026-12-18:
// "NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs". Argus stays the internal code name.
// Publication needs NeoCloudz sign-off on brand use and the Human's G4 go.

export const site = {
  brand: 'NeoCloudz Token Factory Cookbooks',
  byline: 'built by Collegium Machina Labs',
  brandLine: 'NeoCloudz Token Factory Cookbooks, built by Collegium Machina Labs',
  hero: "Don't start from a model. Start from a cookbook.",
  domain: 'cmlabs.harishparam.com', // custom domain, set up at G4 only
  // Book-a-call is the primary CTA (REQ-GAL-008). Set the scheduling URL before G4.
  // Each click carries ?cookbook=<id> so calls booked are counted per cookbook (B-06, B-07).
  bookCallUrl: '',
  neocloudzUrl: 'https://neocloudz.com',
  preview: true, // shows the "private preview" banner; false at G4
};

export function bookCallHref(cookbookId) {
  if (!site.bookCallUrl) return '#book-a-call';
  const u = new URL(site.bookCallUrl);
  u.searchParams.set('utm_source', 'cookbook-gallery');
  if (cookbookId) u.searchParams.set('cookbook', cookbookId);
  return u.toString();
}
