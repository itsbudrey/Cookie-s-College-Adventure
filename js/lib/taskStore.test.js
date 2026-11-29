import { test, expect } from "@jest/globals";
import {
  pickTasks,
  createTaskTracker,
  saveTracker,
  loadOrCreateTracker,
} from "./taskStore.js";
import { taskPool } from "../data/tasks.js";

const fakeStorage = () => {
  const data = {};
  return {
    getItem: (k) => (k in data ? data[k] : null),
    setItem: (k, v) => {
      data[k] = v;
    },
  };
};

test("pickTasks returns the right count with no repeats", () => {
  const picked = pickTasks(taskPool, 4);
  expect(picked.length).toBe(4);
  expect(new Set(picked.map((t) => t.id)).size).toBe(4);
});

test("pickTasks does not break when count is bigger than the pool", () => {
  expect(pickTasks(taskPool, 999).length).toBe(taskPool.length);
});

test("pickTasks does not change the original pool", () => {
  const before = taskPool.map((t) => t.id);
  pickTasks(taskPool, 3);
  expect(taskPool.map((t) => t.id)).toEqual(before);
});

test("a matching snapshot completes its task and moves progress", () => {
  const tracker = createTaskTracker([taskPool[3], taskPool[0]]);
  const result = tracker.completeFromSnapshot({
    buildingID: "Krannert",
    sceneID: "k_dance",
    timestamp: 1,
  });
  expect(result.id).toBe("T004");
  expect(tracker.getProgress()).toEqual({ done: 1, total: 2, fraction: 0.5 });
});

test("a non-matching snapshot does nothing", () => {
  const tracker = createTaskTracker([taskPool[3]]);
  expect(
    tracker.completeFromSnapshot({
      buildingID: "ISR",
      sceneID: "i_fusion",
      timestamp: 1,
    }),
  ).toBe(null);
  expect(tracker.getProgress().done).toBe(0);
});

test("the same snapshot cannot complete a task twice", () => {
  const tracker = createTaskTracker([taskPool[3]]);
  const snap = { buildingID: "Krannert", sceneID: "k_dance", timestamp: 1 };
  tracker.completeFromSnapshot(snap);
  expect(tracker.completeFromSnapshot(snap)).toBe(null);
  expect(tracker.isComplete()).toBe(true);
});

test("save then load keeps the same tasks and progress", () => {
  const storage = fakeStorage();
  const tracker = createTaskTracker([taskPool[0], taskPool[1]]);
  tracker.markDone("T002");
  saveTracker(tracker, storage);
  const restored = loadOrCreateTracker(taskPool, 3, storage);
  expect(restored.listTasks().map((t) => t.id)).toEqual(["T001", "T002"]);
  expect(restored.isDone("T002")).toBe(true);
});

test("empty storage gives a fresh set of tasks", () => {
  expect(
    loadOrCreateTracker(taskPool, 3, fakeStorage()).listTasks().length,
  ).toBe(3);
});

test("pickTasks gives a different building for each of the first 3 picks", () => {
  // Random, so run it a bunch of times to be sure.
  for (let run = 0; run < 50; run++) {
    const picked = pickTasks(taskPool, 3);
    const buildings = new Set(picked.map((t) => t.buildingID));
    expect(buildings.size).toBe(3);
  }
});

test("with 4 picks, every building still shows up at least once", () => {
  for (let run = 0; run < 50; run++) {
    const picked = pickTasks(taskPool, 4);
    const buildings = new Set(picked.map((t) => t.buildingID));
    expect(buildings.size).toBe(4);
  }
});
