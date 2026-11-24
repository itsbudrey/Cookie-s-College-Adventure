export const buildingID = "Green Street";
export const CATEGORY_TO_SCENE_ID = {
  eat: "gs_eat",
  cafe: "gs_cafe",
  shop: "gs_shop",
};

export const SCREEN_IDS = {
  map: "SC000",
  street: "SC001",
  cuisines: "SC002",
  shops: "SC003",
  cafes: "SC004",
};

export const CUISINES = {
  Italian: { id: "CU01", icon: "🍝", screenId: "SC005" },
  Mexican: { id: "CU02", icon: "🌮", screenId: "SC006" },
  Indian: { id: "CU03", icon: "🍛", screenId: "SC007" },
  Thai: { id: "CU04", icon: "🍜", screenId: "SC008" },
  Korean: { id: "CU05", icon: "🍲", screenId: "SC009" },
  "Middle Eastern": { id: "CU06", icon: "🥙", screenId: "SC010" },
  Japanese: { id: "CU07", icon: "🍣", screenId: "SC011" },
  Chinese: { id: "CU08", icon: "🥡", screenId: "SC012" },
};

export const BUILDINGS = [
  {
    id: "BL01",
    h: 230,
    c: "#efc760",
    a: "#ef7b45",
    icon: "📚",
    label: "Books",
  },
  {
    id: "BL02",
    h: 300,
    c: "#dd7141",
    a: "#4c8da9",
    icon: "🍜",
    label: "Eat Meal",
    screen: "cuisines",
  },
  {
    id: "BL03",
    h: 250,
    c: "#86bdc9",
    a: "#e76235",
    icon: "🎮",
    label: "Arcade",
  },
  {
    id: "BL04",
    h: 320,
    c: "#f3a6b5",
    a: "#e56f8b",
    icon: "☕",
    label: "Cafe",
    screen: "cafes",
  },
  {
    id: "BL05",
    h: 240,
    c: "#b9dfc8",
    a: "#ef7b45",
    icon: "🥐",
    label: "Bakery",
  },
  {
    id: "BL06",
    h: 290,
    c: "#5b9db8",
    a: "#e76235",
    icon: "🛍️",
    label: "Shop",
    screen: "shops",
  },
  {
    id: "BL07",
    h: 220,
    c: "#efc760",
    a: "#4c8da9",
    icon: "💈",
    label: "Salon",
  },
];

export const EAT_MESSAGE = "The food was amazing!";
export const DEFAULT_ICON = "📍";
export const DEFAULT_MESSAGE = "That was fun!";
