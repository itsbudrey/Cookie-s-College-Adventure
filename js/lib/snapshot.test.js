/**
 * @jest-environment jsdom
 */
import {
  createSnapshot,
  isSceneInCollection,
  saveSnapshots,
  loadSnapshots,
  snapshotCollectionKey,
  takeSnapshot,
  sortSnapshots,
  formatTimestamp,
} from "./snapshot.js";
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
      createSnapshot("Green Street", "gs_eat"),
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

describe("saving/loading tests", () => {
  beforeEach(() => {
    localStorage.clear(); //for the sake of testing, to avoid any impacts on other tests
  });
  test("verify data is the same after saving to/loading from Local Storage", () => {
    const snapshots = [];
    snapshots.push(
      createSnapshot("Main Library", "m_friends"),
      createSnapshot("Green Street", "gs_eat"),
      createSnapshot("Krannert", "k_dance"),
    );
    saveSnapshots(snapshots);
    const returnedSnapshots = loadSnapshots();
    expect(returnedSnapshots).toEqual(snapshots); //verifying the two arrays contain the same values
  });

  test("verify that nothing saved returns an empty array", () => {
    const returnedSnapshots = loadSnapshots();
    expect(returnedSnapshots).toEqual([]);
  });

  test("verify that passing a non-array results in an error", () => {
    const snapshots = "wrong";
    expect(() => saveSnapshots(snapshots)).toThrow("array!");
  });

  test("verify that passing invalid text recovers appropriately from an error", () => {
    localStorage.setItem(snapshotCollectionKey, "hello");
    expect(loadSnapshots()).toEqual([]); //should return empty array
  });

  test("verify that loadSnapshot recovers appropriately for non-arrays", () => {
    localStorage.setItem(snapshotCollectionKey, 5); //stores "5"
    expect(loadSnapshots()).toEqual([]);
  });
});

describe("takeSnapshot tests", () => {
  beforeEach(() => {
    localStorage.clear(); //for the sake of testing, to avoid any impacts on other tests
  });
  test("a new snapshot gets saved", () => {
    expect(takeSnapshot("ISR", "i_saporito")).toBe(true);
    const loaded = loadSnapshots();
    expect(loaded).toMatchObject([
      { buildingID: "ISR", sceneID: "i_saporito" },
    ]);
  });
  test("two different scenes are kept", () => {
    expect(takeSnapshot("Krannert", "k_dance")).toBe(true);
    expect(takeSnapshot("Green Street", "gs_eat")).toBe(true);
    const loaded = loadSnapshots();
    expect(loaded).toMatchObject([
      { buildingID: "Krannert", sceneID: "k_dance" },
      { buildingID: "Green Street", sceneID: "gs_eat" },
    ]);
  });

  test("duplicate doesn't create a 2nd snapshot", () => {
    expect(takeSnapshot("Krannert", "k_dance")).toBe(true);
    expect(takeSnapshot("Krannert", "k_dance")).toBe(false);
    const loaded = loadSnapshots();
    expect(loaded).toMatchObject([
      { buildingID: "Krannert", sceneID: "k_dance" },
    ]);
  });

  test("invalid input throws, and nothing gets saved", () => {
    expect(() => takeSnapshot("hullabaloo", "k_dance")).toThrow("building!");
    expect(loadSnapshots()).toEqual([]);
  });

  test("invalid building and pre-existing snapshot", () => {
    expect(takeSnapshot("Krannert", "k_dance")).toBe(true);
    expect(() => takeSnapshot("hullabaloo", "k_dance")).toThrow("building!");
    expect(loadSnapshots()).toMatchObject([
      { buildingID: "Krannert", sceneID: "k_dance" },
    ]);
  });
});

describe("sortSnapshots tests", () => {
  const one = {
    sceneID: "gs_cafe",
    buildingID: "Green Street",
    timestamp: 300,
  };
  const two = { sceneID: "k_dance", buildingID: "Krannert", timestamp: 200 };
  const three = { sceneID: "i_saporito", buildingID: "ISR", timestamp: 400 };
  const four = {
    sceneID: "m_solo",
    buildingID: "Main Library",
    timestamp: 100,
  };
  test("sorting out of order snapshots", () => {
    const snapshots = [one, two, three, four];
    const sorted = sortSnapshots(snapshots);
    expect(sorted).toMatchObject([
      { sceneID: "m_solo", buildingID: "Main Library", timestamp: 100 },
      { sceneID: "k_dance", buildingID: "Krannert", timestamp: 200 },
      { sceneID: "gs_cafe", buildingID: "Green Street", timestamp: 300 },
      { sceneID: "i_saporito", buildingID: "ISR", timestamp: 400 },
    ]);
  });

  test("original array unchanged after sorting", () => {
    const snapshots = [one, two, three, four];
    const sorted = sortSnapshots(snapshots);
    expect(sorted).not.toBe(snapshots);
    expect(snapshots).toMatchObject([
      { sceneID: "gs_cafe", buildingID: "Green Street", timestamp: 300 },
      { sceneID: "k_dance", buildingID: "Krannert", timestamp: 200 },
      { sceneID: "i_saporito", buildingID: "ISR", timestamp: 400 },
      {
        sceneID: "m_solo",
        buildingID: "Main Library",
        timestamp: 100,
      },
    ]);
  });

  test("sorting empty array returns an empty array", () => {
    const snapshots = [];
    expect(sortSnapshots(snapshots)).toEqual([]);
  });

  test("passing non-array throws error appropriately", () => {
    const error = "cookies";
    expect(() => sortSnapshots(error)).toThrow("array!");
  });
});

describe("formatTimestamp tests", () => {
  test("formatted timestamp contains expected info", () => {
    const date = new Date(2022, 10, 6, 4, 24, 0);

    expect(formatTimestamp(date.getTime())).toContain("2022");
    expect(formatTimestamp(date.getTime())).toContain("November");
    expect(typeof formatTimestamp(date.getTime())).toBe("string");
  });
});
