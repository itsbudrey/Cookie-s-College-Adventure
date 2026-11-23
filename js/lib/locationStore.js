// Validation + lookup for location records. No UI code in here.
//
// createLocationStore(records) checks every record, rejects bad ones (and
// duplicate ids), and returns lookup functions. It takes the records as an
// argument so tests can feed it deliberately broken data.

import { greenStreetRecords } from "../data/greenStreet.js";
import { CUISINES } from "../data/ids.js";

export const CATEGORIES = ["shop", "eat", "cafe"];
const ID_PATTERN = /^GS\d{3}$/; // "GS" followed by exactly 3 digits

// Values used when a record leaves an optional field out.
const DEFAULTS = {
  cuisines: [],
  icon: null, // shops and cafes set this; restaurants use their cuisine's icon
  message: null, // shops and cafes set this
  address: null,
  lat: null,
  lng: null,
  details: "",
  verified: false,
  mapPoint: null, // illustrative SVG position, NOT real lat/lng
};

/** Returns a list of problems with one raw record. Empty list = valid. */
function validateRecord(raw) {
  if (raw === null || typeof raw !== "object") {
    return ["record is not an object"];
  }

  const problems = [];

  if (typeof raw.id !== "string" || !ID_PATTERN.test(raw.id)) {
    problems.push(`id must look like GS001 (got ${JSON.stringify(raw.id)})`);
  }
  if (typeof raw.name !== "string" || raw.name.trim() === "") {
    problems.push("name must be a non-empty string");
  }
  if (!CATEGORIES.includes(raw.category)) {
    problems.push(
      `category must be one of ${CATEGORIES.join(", ")} (got ${JSON.stringify(raw.category)})`,
    );
  }

  const cuisines = raw.cuisines ?? [];
  if (
    !Array.isArray(cuisines) ||
    cuisines.some((c) => typeof c !== "string" || c.trim() === "")
  ) {
    problems.push("cuisines must be an array of non-empty strings");
  } else if (raw.category === "eat" && cuisines.length === 0) {
    problems.push("eat records need at least one cuisine");
  } else if (raw.category !== "eat" && cuisines.length > 0) {
    problems.push("only eat records can have cuisines");
  }

  // Cuisine names must match the CUISINES table in data/ids.js exactly.
  const unknownCuisines = (
    Array.isArray(raw.cuisines) ? raw.cuisines : []
  ).filter((c) => typeof c === "string" && !CUISINES[c]);
  if (unknownCuisines.length > 0) {
    problems.push(
      `unknown cuisine(s): ${unknownCuisines.join(", ")} (add them to CUISINES in data/ids.js)`,
    );
  }

  // Optional display fields must be text when present.
  if (raw.icon != null && typeof raw.icon !== "string") {
    problems.push("icon must be a string");
  }
  if (raw.message != null && typeof raw.message !== "string") {
    problems.push("message must be a string");
  }

  const hasLat = raw.lat != null;
  const hasLng = raw.lng != null;
  if (hasLat !== hasLng) {
    problems.push("lat and lng must either both be set or both be null");
  } else if (hasLat) {
    const latOk =
      typeof raw.lat === "number" && raw.lat >= -90 && raw.lat <= 90;
    const lngOk =
      typeof raw.lng === "number" && raw.lng >= -180 && raw.lng <= 180;
    if (!latOk || !lngOk)
      problems.push("lat/lng must be numbers in a valid range");
  }

  return problems;
}

/** Fills in defaults and freezes the record so UI code can't change it by accident. */
function normalize(raw) {
  const cuisines = Object.freeze([...(raw.cuisines ?? [])]);
  return Object.freeze({ ...DEFAULTS, ...raw, cuisines });
}

export function createLocationStore(records) {
  const byId = new Map(); // id -> record. Map keeps insertion order.
  const loadErrors = [];

  let input = records;
  if (!Array.isArray(input)) {
    loadErrors.push({
      index: -1,
      id: null,
      problems: ["dataset is not an array"],
    });
    console.error(
      "Location dataset is not an array. Starting with no records.",
    );
    input = [];
  }

  input.forEach((raw, index) => {
    const problems = validateRecord(raw);

    // Duplicate check: the first record with an id wins; later ones are rejected.
    if (problems.length === 0 && byId.has(raw.id)) {
      problems.push(
        `duplicate id ${raw.id} (already used by "${byId.get(raw.id).name}")`,
      );
    }

    if (problems.length > 0) {
      const id = raw && typeof raw === "object" ? (raw.id ?? null) : null;
      loadErrors.push({ index, id, problems });
      console.error(
        `Rejected record #${index} (id: ${id}):`,
        problems.join("; "),
      );
      return;
    }

    byId.set(raw.id, normalize(raw));
  });

  function listAll() {
    return [...byId.values()];
  }

  /** Look up one record. Never throws. Check result.ok before using result.record. */
  function getById(id) {
    if (typeof id !== "string" || !ID_PATTERN.test(id)) {
      return {
        ok: false,
        error: `${JSON.stringify(id)} is not a valid location ID (expected something like GS001).`,
      };
    }
    const record = byId.get(id);
    if (!record) {
      return { ok: false, error: `No location has the ID ${id}.` };
    }
    return { ok: true, record };
  }

  function listByCategory(category) {
    return listAll().filter((r) => r.category === category);
  }

  /** Cuisines in the order they first appear in the data (no duplicates). */
  function listCuisines() {
    const seen = new Set();
    for (const r of listByCategory("eat")) {
      r.cuisines.forEach((c) => seen.add(c));
    }
    return [...seen];
  }

  function listByCuisine(cuisine) {
    return listByCategory("eat").filter((r) => r.cuisines.includes(cuisine));
  }

  return {
    getById,
    listAll,
    listByCategory,
    listCuisines,
    listByCuisine,
    getLoadErrors: () => [...loadErrors],
    isEmpty: () => byId.size === 0,
  };
}

// The store the app actually uses.
export const greenStreetStore = createLocationStore(greenStreetRecords);
