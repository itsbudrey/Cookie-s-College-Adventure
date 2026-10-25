// Green Street records. DATA ONLY: no UI and no lookup logic lives here.
//
// ALL ENTRIES BELOW ARE UNVERIFIED SAMPLE DATA carried over from the original
// prototype. Do not treat them as confirmed businesses, addresses, or cuisines.
//
// Rules for editing:
//  - Every id is unique and permanent. NEVER renumber or reuse an id,
//    even if you delete a record. The next new record is GS040.
//  - category is "shop", "eat", or "cafe".
//  - "eat" records need at least one cuisine; other categories use none.
//  - Leave address/lat/lng out until verified. When you add them, add
//    lat AND lng together, and set verified: true.

export const greenStreetRecords = [
  // --- Shops ---
  { id: "GS001", name: "Target", category: "shop" },
  { id: "GS002", name: "CVS", category: "shop" },
  { id: "GS003", name: "Digiso", category: "shop" },
  { id: "GS004", name: "Game Day", category: "shop" },

  // --- Cafes ---
  { id: "GS005", name: "Kung Fu Tea", category: "cafe" },
  { id: "GS006", name: "Cocomero", category: "cafe" },
  { id: "GS007", name: "BrewLab Coffee", category: "cafe" },
  { id: "GS008", name: "Caffe Bene", category: "cafe" },
  { id: "GS009", name: "Cotti Coffee", category: "cafe" },
  { id: "GS010", name: "Yummy Future Cafe", category: "cafe" },

  // --- Eat: Italian ---
  { id: "GS011", name: "Manolo’s Pizza", category: "eat", cuisines: ["Italian"] },
  { id: "GS012", name: "Noodles & Company", category: "eat", cuisines: ["Italian"] },
  { id: "GS013", name: "Rosati’s", category: "eat", cuisines: ["Italian"] },

  // --- Eat: Mexican ---
  { id: "GS014", name: "Maize", category: "eat", cuisines: ["Mexican"] },
  { id: "GS015", name: "Burrito King", category: "eat", cuisines: ["Mexican"] },
  { id: "GS016", name: "Chipotle", category: "eat", cuisines: ["Mexican"] },

  // --- Eat: Indian ---
  { id: "GS017", name: "Signature Grill", category: "eat", cuisines: ["Indian"] },
  { id: "GS018", name: "Kohinoor", category: "eat", cuisines: ["Indian"] },
  { id: "GS019", name: "Masala Indian House", category: "eat", cuisines: ["Indian"] },

  // --- Eat: Thai ---
  { id: "GS020", name: "Bangkok Thai", category: "eat", cuisines: ["Thai"] },
  { id: "GS021", name: "Basil Thai", category: "eat", cuisines: ["Thai"] },
  { id: "GS022", name: "Sticky Rice", category: "eat", cuisines: ["Thai"] },

  // --- Eat: Korean ---
  { id: "GS023", name: "Spoon House", category: "eat", cuisines: ["Korean"] },
  { id: "GS024", name: "K-Bowl", category: "eat", cuisines: ["Korean"] },
  { id: "GS025", name: "Yogi", category: "eat", cuisines: ["Korean"] },

  // --- Eat: Middle Eastern / Japanese ---
  { id: "GS026", name: "Jerusalem", category: "eat", cuisines: ["Middle Eastern"] },
  // Listed under both cuisines in the original prototype. One business, one id.
  { id: "GS027", name: "Oozu Ramen", category: "eat", cuisines: ["Middle Eastern", "Japanese"] },
  { id: "GS028", name: "Shawarma Joint", category: "eat", cuisines: ["Middle Eastern"] },
  { id: "GS029", name: "Sushi Ichiban", category: "eat", cuisines: ["Japanese"] },
  { id: "GS030", name: "Sakanaya", category: "eat", cuisines: ["Japanese"] },

  // --- Eat: Chinese ---
  { id: "GS031", name: "Lao Sze Chuan", category: "eat", cuisines: ["Chinese"] },
  { id: "GS032", name: "EVO Cafe", category: "eat", cuisines: ["Chinese"] },
  { id: "GS033", name: "Golden Harbor", category: "eat", cuisines: ["Chinese"] },

  // --- Eat: Fast Food ---
  { id: "GS034", name: "Raising Cane’s", category: "eat", cuisines: ["Fast Food"] },
  { id: "GS035", name: "McDonald’s", category: "eat", cuisines: ["Fast Food"] },
  { id: "GS036", name: "Subway", category: "eat", cuisines: ["Fast Food"] },

  // --- Eat: Vegetarian ---
  { id: "GS037", name: "Red Herring", category: "eat", cuisines: ["Vegetarian"] },
  { id: "GS038", name: "The Bread Company", category: "eat", cuisines: ["Vegetarian"] },
  { id: "GS039", name: "Forage Kitchen", category: "eat", cuisines: ["Vegetarian"] },
];