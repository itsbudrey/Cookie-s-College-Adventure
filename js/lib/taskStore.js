const STORAGE_KEY = "cookieTasks";

export function pickTasks(pool, count, random = Math.random) {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.max(0, Math.min(count, copy.length)));
}

export function createTaskTracker(tasks, doneIds = []) {
  const validIds = new Set(tasks.map((t) => t.id));
  const done = new Set(doneIds.filter((id) => validIds.has(id)));

  return {
    listTasks: () => tasks.map((t) => ({ ...t, done: done.has(t.id) })),
    isDone: (id) => done.has(id),

    markDone(id) {
      if (!validIds.has(id)) return false;
      done.add(id);
      return true;
    },

    completeFromSnapshot(snapshot) {
      const match = tasks.find(
        (t) =>
          !done.has(t.id) &&
          t.buildingID === snapshot.buildingID &&
          t.sceneID === snapshot.sceneID,
      );
      if (!match) return null;
      done.add(match.id);
      return match;
    },

    getProgress() {
      const total = tasks.length;
      const count = done.size;
      return { done: count, total, fraction: total === 0 ? 0 : count / total };
    },

    isComplete: () => tasks.length > 0 && done.size === tasks.length,
    toSaveData: () => ({ taskIds: tasks.map((t) => t.id), doneIds: [...done] }),
  };
}

export function saveTracker(tracker, storage = globalThis.localStorage) {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(tracker.toSaveData()));
  } catch {
  }
}

export function loadOrCreateTracker(pool, count, storage = globalThis.localStorage) {
  try {
    const saved = JSON.parse(storage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.taskIds)) {
      const tasks = saved.taskIds
        .map((id) => pool.find((t) => t.id === id))
        .filter(Boolean);
      if (tasks.length > 0) return createTaskTracker(tasks, saved.doneIds ?? []);
    }
  } catch {

  }
const fresh = createTaskTracker(pickTasks(pool, count));
saveTracker(fresh, storage);
return fresh;
}