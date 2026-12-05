// Page content. Edit text and photos here.

export const ROOMS = [
  { id: "deluxe", name: "Deluxe double", img: "room-deluxe", alt: "A double bed with a patterned throw and wall lights", points: ["Double bed", "Private bathroom with shower", "Flat-screen TV", "Wardrobe"] },
  { id: "canopy", name: "Canopy room", img: "room-canopy", alt: "A bed under a white canopy with a striped blanket", points: ["Double bed with canopy net", "Private bathroom", "Garden-side window"] },
  { id: "tropical", name: "Garden room", img: "room-tropical", alt: "A bed with tropical-print bedding and a wooden headboard", points: ["Double bed", "Private bathroom", "Some rooms with a balcony"] },
  { id: "standard", name: "Standard room", img: "room-standard", alt: "A simple double room with a wardrobe", points: ["Double bed", "Private bathroom", "Good for a night before the SGR"] },
];

export const WALK = [
  ["driveway", "Turn in off the road", "A hedge-lined lane leads in, away from the Mombasa Road traffic."],
  ["villa-front", "Meet the villa", "Balustrades, arches and palms. Hard to miss."],
  ["reception", "Karibu at reception", "The front desk is open around the clock."],
  ["garden-palms", "Through the garden", "Palms, lawn and quiet corners between the buildings."],
  ["pool-arch", "Find the pool", "Through the arched doors, the water is waiting."],
  ["playground", "The kids' park", "Slides, swings and a carousel, in sight of the tables."],
  ["sports-bar", "Grab a seat for the match", "Big screens, red chairs and a cold one."],
  ["lounge-fairy", "Stay for 3G Lounge", "After dark, the string lights take over."],
];

// [file, category, caption, useFullSize]
export const GALLERY = [
  ["villa-front", "hotel", "The villa"], ["lounge-lights", "nights", "3G Lounge after dark", true], ["kuku-plate", "food", "Chicken in tomato and onion"],
  ["playground", "family", "The kids' park"], ["room-deluxe", "hotel", "Deluxe double room"], ["choma-board", "food", "Nyama choma on the board"],
  ["pool-arch", "family", "Through to the pool"], ["neon-tunnel", "nights", "The neon walkway"], ["carousel", "family", "The carousel"],
  ["sports-bar", "nights", "Match day in the sports bar"], ["villa-wide", "hotel", "Balconies and palms"], ["guinness", "food", "A cold Guinness"],
  ["room-canopy", "hotel", "Canopy room"], ["lounge-fairy", "nights", "String lights over the lounge"], ["garden-palms", "hotel", "The garden"],
  ["slides", "family", "Slides and towers"], ["vip-corner", "nights", "The VIP corner"], ["conference-buffet", "events", "Buffet set for a conference"],
  ["choma-feast", "food", "Choma for the table"], ["red-bar-seats", "nights", "Red seats at the bar"], ["reception", "hotel", "Karibu at reception"],
  ["kiddie-ride", "family", "Rides for the little ones"], ["conference-room", "events", "A conference in session"], ["room-tropical", "hotel", "Garden room"],
];

export const REVIEWS = [
  ["Best hidden gem within Kitengela. The service and ambience is superb… The kienyeji chicken is on point.", "John N."],
  ["Their rooms are very clean n fresh meals… best customer service especially after the new management.", "Peter P."],
  ["With the renovation they have made the place looks like a totally different and beautiful place.", "Eugene A."],
  ["Cheap food prices, delicious meals, cool environment… swimming pool, good security.", "Dantteh J."],
  ["Amazing place for family with a kids corner and amazing food.", "Zachary G."],
  ["The chapatis are dope. I had to carry them home.", "Nicky M."],
  ["A chill place to watch a match.", "Joyce N."],
  ["Good place for conferences and business meetings.", "Geoffrey M."],
  ["Relaxed and cozy, friendly staff.", "Hans-Jürgen W."],
  ["Ordered food which came on time as promised and great meals.", "William W."],
];

export const EVENT_TYPES = ["Conference / training", "Business meeting", "Birthday", "Chama meeting", "Family day", "Graduation party", "Company party", "Match-day group booking"];

// "Why choose Green Grand Garden": each point is backed by guest reviews or the hotel's listings.
export const WHY = [
  { t: "Easy to reach", d: "Between Mombasa Road and the Kitengela–Namanga road, 13 km from the SGR terminus and 20 km from JKIA.", img: "driveway" },
  { t: "Renovated, under new management", d: "Regulars say the place looks completely different since the renovation, with cleaner rooms and better service.", img: "villa-front" },
  { t: "Made for families", d: "A swimming pool, a kids' park with slides, swings and a carousel, and tables where parents can watch.", img: "carousel" },
  { t: "Food people come back for", d: "Kienyeji chicken, nyama choma and chapatis that guests take home, at prices reviewers call fair.", img: "kuku-plate" },
  { t: "Ready for business", d: "Conference halls, buffet lunches and tea breaks, Wi-Fi throughout and rooms for delegates.", img: "conference-buffet" },
  { t: "Open around the clock", d: "A 24-hour front desk, secure parking inside the compound and staff guests describe as friendly.", img: "reception" },
];
