import { createSnapshot, isSceneInCollection } from "./snapshot.js";
import { test, expect, describe, beforeEach, afterEach } from "@jest/globals";
test("correctly creates Snapshot object", () => {
  const timeBefore = Date.now();
  const snap1 = createSnapshot("Krannert", "k_dance");
  const timeAfter = Date.now();
  expect(snap1.buildingID).toBe("Krannert");
  expect(snap1.sceneID).toBe("k_dance");
  expect(snap1.timestamp >= timeBefore).toBe(true); // these two lines verify that the snapshot timestamp is within the correct time range
  expect(snap1.timestamp <= timeAfter).toBe(true);
  expect(() => createSnapshot("Illini Union", "i_saporito")).toThrow(
    "Parameter: Illini Union is not a building!",
  );
  expect(() => createSnapshot("Main Library", "hullabaloo")).toThrow(
    "Parameter: hullabaloo is not a scene at Main Library or in the map!",
  );
  expect(() => createSnapshot("Krannert", "m_tech")).toThrow(
    "Both the sceneID and buildingID are valid, but the wrong building was passed -> Building: Krannert Scene: m_tech. Correct building is: Main Library",
  );
});

test("correctly identifies invalid building input", () => {
  expect(() => createSnapshot("Illini Union", "i_saporito")).toThrow(
    "Parameter: Illini Union is not a building!",
  );
});

test("correctly identifies invalid scene input", () => {
  expect(() => createSnapshot("Main Library", "hullabaloo")).toThrow(
    "Parameter: hullabaloo is not a scene at Main Library or in the map!",
  );
});

test("correctly identifies wrong, but valid building input", () => {
  expect(() => createSnapshot("Krannert", "m_tech")).toThrow("Correct");
});

describe("checking for snapshots in collections", () => {
  const snapshots = [];
  beforeEach(() => {
    snapshots.push(
      createSnapshot("Main Library", "m_friends"),
      createSnapshot("Green Street", "g_italian"),
      createSnapshot("Krannert", "k_dance"),
    );
  });
  afterEach(() => {
    snapshots.length = 0;
  });

  test("correctly identifies snapshot in collection", () => {
    expect(isSceneInCollection(snapshots, "k_dance")).toBe(true);
  });

  test("correctly identifies snapshot as not present in collection", () => {
    expect(isSceneInCollection(snapshots, "k_read")).toBe(false);
  });
});

test("correctly identifies snapshot as not present in empty collection", () => {
  const snapshots = [];
  expect(isSceneInCollection(snapshots, "k_read")).toBe(false);
});

test("correctly identifies collection as non-array", () => {
  const snapshots = "hehehe";
  expect(() => isSceneInCollection(snapshots, "k_dance")).toThrow("array!");
});
