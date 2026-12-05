# Green Grand Garden (3Gs Hotel) website

Vite + React + React Router. Each page is its own file in `src/pages/`.

```
npm install
npm run dev
```

| What | File |
|---|---|
| Routes | `src/main.jsx` |
| Home (hero film, day/night switch, walk-through) | `src/pages/Home.jsx` |
| Rooms + availability form | `src/pages/Rooms.jsx` |
| Full food & drinks menu | `src/pages/Menu.jsx` (items in `src/data/menu.js`) |
| 3G Lounge + Nyama Fest | `src/pages/Lounge.jsx` |
| Pool & kids' park | `src/pages/Family.jsx` |
| Conferences & event builder | `src/pages/Events.jsx` |
| Gallery | `src/pages/Gallery.jsx` |
| Visit / directions | `src/pages/Visit.jsx` |
| Rooms, walk, gallery, reviews text | `src/data/content.js` |
| Phone, address, links | `src/config/site.js` |
| Photos, videos, fonts | `public/assets/` |

## Remove the preview notice before presenting

In `src/config/site.js` set `SHOW_PREVIEW_NOTICE = false`. That hides the top bar (`src/components/PreviewRibbon.jsx`) and the footer credit (`src/components/Footer.jsx`). At launch also delete the `noindex` line in `index.html`.

## To confirm with the hotel
- Is 0716 274699 on WhatsApp? (all booking buttons send there)
- Room types, rates and real room names
- Menu and prices (add `price: "KES 650"` in `src/data/menu.js`)
- Pool hours and day-visit charges, kids' park charges
- Next Nyama Fest date
