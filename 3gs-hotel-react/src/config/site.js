// Everything about the hotel that appears in more than one place lives here.

export const SITE = {
  name: "Green Grand Garden",
  short: "3Gs Hotel",
  lounge: "3G Lounge",
  place: "Athi River, off Mombasa Road",
  address: "Transview Avenue, Athi River (plus code HX7F+68)",
  plusCode: "HX7F+68 Athi River",
  phoneDisplay: "0716 274699",
  phoneTel: "+254716274699",
  whatsapp: "254716274699", // confirm with the hotel that this number is on WhatsApp
  lat: -1.4369375,
  lng: 36.9733125,
  googleMaps: "https://www.google.com/maps/place/3GsHotel+(Green+Grand+Garden)/@-1.4369375,36.9733125,17z",
  directions: "https://www.google.com/maps/dir/?api=1&destination=-1.4369375,36.9733125",
  googleRating: "3.8",
  googleReviews: "178",
  checkOut: "11:00",
};

// ─── PREVIEW SETTINGS ─────────────────────────────────────────────
// Set SHOW_PREVIEW_NOTICE to false to hide the "Website concept…" bar
// at the top and the "Concept by Tavoreli Tech" line in the footer.
export const SHOW_PREVIEW_NOTICE = true;
export const PREVIEW_UNTIL = "4 January"; // one month from 4 December
// ──────────────────────────────────────────────────────────────────

export const waLink = (text) =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
export const makeRef = () => "3G-" + Date.now().toString(36).slice(-5).toUpperCase();
export const img = (name, small = true) => `/assets/img/${name}${small ? "-sm" : ""}.jpg`;
