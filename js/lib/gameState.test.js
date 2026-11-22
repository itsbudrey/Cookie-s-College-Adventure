import { beforeEach, expect, test } from "@jest/globals";
// A tiny stand-in for the browser's localStorage, so no extra packages are needed.
function createFakeStorage() {
  let data = {};
  return {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = String(value);
    },
    removeItem: (key) => {
      delete data[key];
    },
    clear: () => {
      data = {};
    },
  };
}

Object.defineProperty(globalThis, "localStorage", {
  value: createFakeStorage(),
  configurable: true,
  writable: true,
});
import {
  createDefaultState,
  loadGameState,
  saveGameState,
  resetGameState,
  hasSavedGame,
  gameStateKey,
} from "./gameState.js";

beforeEach(() => {
  localStorage.clear(); // every test starts with an empty browser storage
});

test("createDefaultState returns a new object each time", () => {
  const a = createDefaultState();
  const b = createDefaultState();
  expect(a).toEqual(b);
  expect(a).not.toBe(b);
});

test("loading with nothing saved returns the default state", () => {
  expect(loadGameState()).toEqual(createDefaultState());
});

test("a saved state loads back identical", () => {
  const state = {
    version: 1,
    currentBuildingId: "ISR",
    currentSceneId: "i_fusion",
  };
  expect(saveGameState(state)).toBe(true);
  expect(loadGameState()).toEqual(state);
});

test("corrupted text falls back to the default state", () => {
  localStorage.setItem(gameStateKey, "{not json");
  expect(loadGameState()).toEqual(createDefaultState());
});

test("wrong shapes fall back to the default state", () => {
  localStorage.setItem(gameStateKey, "[]");
  expect(loadGameState()).toEqual(createDefaultState());
  localStorage.setItem(gameStateKey, JSON.stringify({ version: "x" }));
  expect(loadGameState()).toEqual(createDefaultState());
});

test("saveGameState rejects a bad state", () => {
  expect(() =>
    saveGameState({ version: 1, currentBuildingId: 5, currentSceneId: null }),
  ).toThrow();
});

test("resetGameState clears the save", () => {
  saveGameState(createDefaultState());
  resetGameState();
  expect(localStorage.getItem(gameStateKey)).toBeNull();
});

test("hasSavedGame is false until a valid save exists", () => {
  expect(hasSavedGame()).toBe(false);
  localStorage.setItem(gameStateKey, "{not json");
  expect(hasSavedGame()).toBe(false);
  saveGameState(createDefaultState());
  expect(hasSavedGame()).toBe(true);
});
