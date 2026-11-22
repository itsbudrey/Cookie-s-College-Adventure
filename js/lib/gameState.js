// Game State & Storage: remembers where Cookie is across page refreshes.
// No UI code in here. Uses the global localStorage, like snapshot.js does.
// Snapshots (Jpia) and tasks (Audrey) are saved by their own modules,
// so this only saves Cookie's current location.

export const gameStateKey = "game_state"; // exported so a future "New Game" can clear it
const CURRENT_VERSION = 1; // bump this if the saved shape ever changes

// A brand new game. null means "on the map, not inside any building or scene".
export function createDefaultState() {
  return {
    version: CURRENT_VERSION,
    currentBuildingId: null, // e.g. "ISR", "Green Street" (same ids as buildings.js)
    currentSceneId: null, // e.g. "i_fusion" (same ids as snapshot.js)
  };
}

function isIdOrNull(value) {
  return value === null || typeof value === "string";
}

// Checks that an object has exactly the fields and types we expect.
function isValidState(state) {
  return (
    state !== null &&
    typeof state === "object" &&
    !Array.isArray(state) &&
    state.version === CURRENT_VERSION &&
    isIdOrNull(state.currentBuildingId) &&
    isIdOrNull(state.currentSceneId)
  );
}

// Returns the saved state, or null if there is no usable save.
// Handles: nothing saved, corrupted text, and a wrong shape.
function readSavedState() {
  const saved = localStorage.getItem(gameStateKey);
  if (saved === null) return null;
  try {
    const parsed = JSON.parse(saved);
    if (isValidState(parsed)) return parsed;
    console.error("Saved game state has the wrong shape, starting fresh!");
  } catch (e) {
    console.error(
      "Saved game state was corrupted, starting fresh. Error: " + e.message,
    );
  }
  return null;
}

// Always returns a valid state: the saved one, or a fresh default.
export function loadGameState() {
  const saved = readSavedState();
  if (saved === null) return createDefaultState();
  // Rebuild the object so stray extra fields in storage never leak into the game.
  return {
    version: saved.version,
    currentBuildingId: saved.currentBuildingId,
    currentSceneId: saved.currentSceneId,
  };
}

// Throws if the caller passes a bad state (a bug in the code),
// returns false if the browser refuses to store it (full or blocked storage).
export function saveGameState(state) {
  if (!isValidState(state)) {
    throw new Error("Cannot save: state does not have the expected shape!");
  }
  try {
    localStorage.setItem(gameStateKey, JSON.stringify(state));
    return true;
  } catch (e) {
    console.error("Could not save game state. Error: " + e.message);
    return false;
  }
}

export function resetGameState() {
  localStorage.removeItem(gameStateKey);
}

// True only if a usable save exists. Lets the start page show Continue vs Start.
export function hasSavedGame() {
  return readSavedState() !== null;
}
