// FULL MENU – food and drinks
// verified: true = named in guest reviews, the hotel's Nyama Fest poster or its photos.
// Everything else is a typical item for an Athi River garden hotel, shown until the hotel
// sends its real menu. Add prices as strings, e.g. price: "KES 650".

export const MENU = [
  {
    id: "breakfast", group: "Food", title: "Breakfast", blurb: "Buffet, à la carte or continental, for guests and early visitors.", image: "restaurant",
    items: [
      { id: "bf-buffet", name: "Breakfast buffet", desc: "Eggs, sausages, toast, fruit, cereal, tea and coffee.", verified: true },
      { id: "bf-continental", name: "Continental breakfast", desc: "Toast, butter and jam, fruit, juice and a hot drink.", verified: true },
      { id: "bf-english", name: "Full English", desc: "Two eggs your way, sausages, beans, toast and grilled tomato." },
      { id: "bf-mandazi", name: "Mandazi & chai", desc: "Freshly fried mandazi with Kenyan tea.", tags: ["Vegetarian"] },
      { id: "bf-arrow", name: "Nduma & sweet potato", desc: "Boiled arrowroot and sweet potato with tea.", tags: ["Vegetarian"] },
    ],
  },
  {
    id: "grill", group: "Food", title: "Grill & nyama choma", blurb: "Charcoal-roasted, served on the board with kachumbari.", image: "choma-board",
    items: [
      { id: "goat-choma", name: "Goat nyama choma", desc: "Per kg, with kachumbari and ugali or wedges.", tags: ["Sharing"] },
      { id: "beef-choma", name: "Beef choma", desc: "Charcoal-roasted beef, per kg.", verified: true, tags: ["Sharing"] },
      { id: "pork-choma", name: "Pork choma", desc: "Roasted pork with a little char, per kg.", verified: true, tags: ["Sharing"] },
      { id: "grill-chicken", name: "Grilled chicken", desc: "Quarter, half or whole.", verified: true },
      { id: "sausages", name: "Special sausages", desc: "The grill's house sausages.", verified: true },
      { id: "mshikaki", name: "Mshikaki", desc: "Marinated beef skewers." },
    ],
  },
  {
    id: "kitchen", group: "Food", title: "Kienyeji & home kitchen", blurb: "The cooking reviewers rate highest.", image: "kuku-plate",
    items: [
      { id: "kienyeji", name: "Kienyeji chicken", desc: "Free-range chicken, slow-cooked. A house favourite.", verified: true, tags: ["Order ahead"] },
      { id: "chicken-tomato", name: "Chicken in tomato & onion", desc: "Wet-fried chicken with fresh tomato and dhania.", verified: true },
      { id: "beef-stew", name: "Beef stew", desc: "Tender beef in a rich gravy." },
      { id: "mbuzi-fry", name: "Mbuzi wet fry", desc: "Goat simmered in tomato and onion." },
      { id: "pilau", name: "Beef pilau", desc: "Spiced rice cooked with beef, with kachumbari." },
      { id: "matumbo", name: "Matumbo fry", desc: "Tripe fried with onions and tomatoes." },
    ],
  },
  {
    id: "fish", group: "Food", title: "Fish", blurb: "Whole fish, fried or stewed.", image: "dining-chairs",
    items: [
      { id: "fish-fry", name: "Whole tilapia, deep fried", desc: "With ugali, greens or chips." },
      { id: "fish-wet", name: "Whole tilapia, wet fry", desc: "Stewed in tomato and coriander." },
      { id: "fish-fillet", name: "Fish fillet & chips", desc: "Pan-fried fillet with lemon." },
    ],
  },
  {
    id: "sides", group: "Food", title: "Sides & salads", blurb: "Including the chapatis guests take home.", image: "choma-wedges",
    items: [
      { id: "chapati", name: "Chapati", desc: "Soft, layered and made to order. Popular enough that guests take extras home.", verified: true, tags: ["Vegetarian"] },
      { id: "wedges", name: "Potato wedges", desc: "Golden wedges, the choma's best friend.", verified: true, tags: ["Vegetarian"] },
      { id: "salad", name: "Garden salad", desc: "Fresh greens, tomato and onion.", verified: true, tags: ["Vegetarian"] },
      { id: "ugali", name: "Ugali", desc: "Fresh and firm.", tags: ["Vegetarian"] },
      { id: "sukuma", name: "Sukuma wiki", desc: "Sautéed kale.", tags: ["Vegetarian"] },
      { id: "chips", name: "Chips", desc: "Plain or masala.", tags: ["Vegetarian"] },
      { id: "rice", name: "Rice", desc: "Plain white rice.", tags: ["Vegetarian"] },
      { id: "kachumbari", name: "Kachumbari", desc: "Tomato, onion and chilli salad.", tags: ["Vegetarian"] },
    ],
  },
  {
    id: "snacks", group: "Food", title: "Snacks & bitings", blurb: "For match nights in the lounge.", image: "sports-bar",
    items: [
      { id: "smokies", name: "Smokies & kachumbari", desc: "A lounge classic." },
      { id: "samosa", name: "Samosas", desc: "Beef or vegetable." },
      { id: "chips-masala", name: "Chips masala", desc: "Chips tossed in a spicy tomato sauce.", tags: ["Vegetarian"] },
      { id: "wings", name: "Chicken wings", desc: "Fried and tossed in a sticky glaze." },
      { id: "groundnuts", name: "Roasted groundnuts", desc: "For sharing with the game on.", tags: ["Vegetarian"] },
    ],
  },
  {
    id: "kids", group: "Food", title: "For the kids", blurb: "Smaller plates, eaten fast so they can get back to the park.", image: "slides",
    items: [
      { id: "kids-chips", name: "Chips & sausage", desc: "The classic." },
      { id: "kids-chicken", name: "Chicken & chips", desc: "A quarter chicken with chips." },
      { id: "kids-juice", name: "Fresh juice", desc: "Mango, passion or mixed.", tags: ["Alcohol-free"] },
    ],
  },
  {
    id: "packages", group: "Food", title: "Buffets & packages", blurb: "For conferences, chamas and celebrations. Agreed with the kitchen ahead of time.", image: "buffet-line",
    items: [
      { id: "conf-full", name: "Full-day conference package", desc: "Morning tea, buffet lunch, afternoon tea and the hall.", verified: true, tags: ["Events"] },
      { id: "conf-half", name: "Half-day conference package", desc: "Hall, one tea break and lunch.", tags: ["Events"] },
      { id: "event-buffet", name: "Event buffet", desc: "Per head, for groups of 30+. Menu agreed with the kitchen.", verified: true, tags: ["Events"] },
      { id: "nyama-fest", name: "Nyama Fest (all-you-can-eat BBQ)", desc: "Beef, pork, chicken, special sausages, wedges and salads. Runs on announced dates.", verified: true, tags: ["Events"] },
    ],
  },
  {
    id: "beer", group: "Drinks", title: "Beers & ciders", blurb: "Cold, and well priced according to the regulars.", image: "guinness",
    items: [
      { id: "guinness", name: "Guinness", desc: "Bottle, served cold or warm.", verified: true },
      { id: "lager", name: "Local lagers", desc: "Tusker, White Cap, Pilsner and others.", verified: true },
      { id: "cider", name: "Ciders", desc: "Apple and pear ciders." },
      { id: "bucket", name: "Beer bucket", desc: "Five cold ones on ice, for match nights." },
    ],
  },
  {
    id: "spirits", group: "Drinks", title: "Spirits, wine & cocktails", blurb: "From the 3G Lounge bar.", image: "red-bar-seats",
    items: [
      { id: "whisky", name: "Whisky", desc: "By the tot or bottle." },
      { id: "gin", name: "Gin & tonic", desc: "Local and imported gins." },
      { id: "vodka", name: "Vodka", desc: "By the tot or bottle." },
      { id: "wine", name: "Wine", desc: "Red, white and rosé by the glass or bottle." },
      { id: "dawa", name: "Dawa", desc: "Vodka, lime, honey and ice." },
      { id: "mojito", name: "Mojito", desc: "Rum, mint, lime and soda." },
    ],
  },
  {
    id: "soft", group: "Drinks", title: "Soft drinks & juices", blurb: "For drivers, kids and the morning after.", image: "vip-corner",
    items: [
      { id: "soda", name: "Sodas", desc: "Coke, Fanta, Sprite and more.", tags: ["Alcohol-free"] },
      { id: "water", name: "Bottled water", desc: "Still or sparkling.", tags: ["Alcohol-free"] },
      { id: "juice", name: "Fresh juice", desc: "Mango, passion, pineapple or mixed.", tags: ["Alcohol-free"] },
      { id: "energy", name: "Energy drinks", desc: "Red Bull and others.", tags: ["Alcohol-free"] },
      { id: "virgin-mojito", name: "Virgin mojito", desc: "Mint, lime and soda.", tags: ["Alcohol-free"] },
    ],
  },
  {
    id: "hot", group: "Drinks", title: "Hot drinks", blurb: "Tea breaks, breakfasts and cool Athi River evenings.", image: "reception",
    items: [
      { id: "chai", name: "Kenyan tea", desc: "With milk, or black with lemon.", tags: ["Alcohol-free"] },
      { id: "coffee", name: "Coffee", desc: "Black or white.", tags: ["Alcohol-free"] },
      { id: "dawa-hot", name: "Hot dawa", desc: "Ginger, lemon and honey.", tags: ["Alcohol-free"] },
    ],
  },
];
