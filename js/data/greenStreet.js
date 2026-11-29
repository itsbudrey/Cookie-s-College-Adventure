// Green Street records. Every place has a permanent ID (GS###).
// Never reuse or renumber an ID, even if a place is removed.
// Shops and cafes carry their own icon + message.
// Restaurants get their icon from their cuisine (see data/ids.js).

export const greenStreetRecords = [
  // =========================
  // SHOPPING
  // =========================
  {
    id: "GS001",
    name: "Target",
    category: "shop",
    icon: "🎯",
    message: "You got food and home essentials!",
  },
  {
    id: "GS002",
    name: "CVS",
    category: "shop",
    icon: "💊",
    message: "You got snacks or medicine!",
  },
  {
    id: "GS003",
    name: "Digiso",
    category: "shop",
    icon: "🧴",
    message: "You got Korean skincare!",
  },
  {
    id: "GS004",
    name: "Game Day",
    category: "shop",
    icon: "🏈",
    message: "Wow, you got school merch!",
  },

  // =========================
  // CAFES
  // =========================
  {
    id: "GS005",
    name: "Kung Fu Tea",
    category: "cafe",
    icon: "🧋",
    message: "The boba was amazing!",
  },
  {
    id: "GS006",
    name: "Cocomero",
    category: "cafe",
    icon: "🍦",
    message: "The frozen yogurt was heavenly!",
  },
  {
    id: "GS007",
    name: "Yummy Future Cafe",
    category: "cafe",
    icon: "🍵",
    message: "The matcha was good!",
  },
  {
    id: "GS008",
    name: "BrewLab Coffee",
    category: "cafe",
    icon: "☕",
    message: "The coffee was amazing!",
  },
  {
    id: "GS009",
    name: "Caffe Bene",
    category: "cafe",
    icon: "☕",
    message: "The coffee was amazing!",
  },
  {
    id: "GS010",
    name: "Cotti Coffee",
    category: "cafe",
    icon: "☕",
    message: "The coffee was amazing!",
  },
  {
    id: "GS011",
    name: "Dunkin",
    category: "cafe",
    icon: "🍩",
    message: "A delicious coffee and donut break!",
  },

  // =========================
  // ITALIAN
  // =========================
  { id: "GS012", name: "Mia Za's", category: "eat", cuisines: ["Italian"] },
  { id: "GS013", name: "Izalco Grill", category: "eat", cuisines: ["Italian"] },
  {
    id: "GS014",
    name: "Dee Dee's Beef",
    category: "eat",
    cuisines: ["Italian"],
  },

  // =========================
  // MEXICAN
  // =========================
  {
    id: "GS015",
    name: "Maize at the Union",
    category: "eat",
    cuisines: ["Mexican"],
  },
  { id: "GS016", name: "Tres Nopales", category: "eat", cuisines: ["Mexican"] },
  {
    id: "GS017",
    name: "Burrito King Mexican Grill",
    category: "eat",
    cuisines: ["Mexican"],
  },

  // =========================
  // INDIAN
  // =========================
  {
    id: "GS018",
    name: "Signature Grill",
    category: "eat",
    cuisines: ["Indian"],
  },
  { id: "GS019", name: "Naya", category: "eat", cuisines: ["Indian"] },
  {
    id: "GS020",
    name: "Mama's Kitchen",
    category: "eat",
    cuisines: ["Indian"],
  },

  // =========================
  // THAI
  // =========================
  { id: "GS021", name: "Bangkok Thai", category: "eat", cuisines: ["Thai"] },
  { id: "GS022", name: "Thai Fusion", category: "eat", cuisines: ["Thai"] },
  { id: "GS023", name: "Sticky Rice", category: "eat", cuisines: ["Thai"] },

  // =========================
  // KOREAN
  // =========================
  {
    id: "GS024",
    name: "Yogi Korean Restaurant",
    category: "eat",
    cuisines: ["Korean"],
  },
  {
    id: "GS025",
    name: "BBQ Chicken Urbana-Champaign",
    category: "eat",
    cuisines: ["Korean"],
  },
  { id: "GS026", name: "YGF Malatang", category: "eat", cuisines: ["Korean"] },

  // =========================
  // MIDDLE EASTERN
  // =========================
  {
    id: "GS027",
    name: "NYC Halal Bros",
    category: "eat",
    cuisines: ["Middle Eastern"],
  },
  {
    id: "GS028",
    name: "Shawarma Joint",
    category: "eat",
    cuisines: ["Middle Eastern"],
  },
  {
    id: "GS029",
    name: "Jerusalem Middle Eastern Cuisine",
    category: "eat",
    cuisines: ["Middle Eastern"],
  },

  // =========================
  // JAPANESE
  // =========================
  { id: "GS030", name: "Sakanya", category: "eat", cuisines: ["Japanese"] },
  { id: "GS031", name: "Sushi Man", category: "eat", cuisines: ["Japanese"] },
  {
    id: "GS032",
    name: "Susuru Ramen Bar",
    category: "eat",
    cuisines: ["Japanese"],
  },

  // =========================
  // CHINESE
  // =========================
  { id: "GS033", name: "Dimsum House", category: "eat", cuisines: ["Chinese"] },
  {
    id: "GS034",
    name: "Northern Cuisine",
    category: "eat",
    cuisines: ["Chinese"],
  },
  {
    id: "GS035",
    name: "Shiquan Wonton",
    category: "eat",
    cuisines: ["Chinese"],
  },
];
