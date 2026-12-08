export const taskListKey = "cookieTasks";
//note for Audrey: renamed it to use for restarting
function shuffle(list, random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickTasks(pool, count, random = Math.random) {
  // Group the shuffled pool by building.
  const groups = new Map();
  for (const task of shuffle(pool, random)) {
    if (!groups.has(task.buildingID)) groups.set(task.buildingID, []);
    groups.get(task.buildingID).push(task);
  }

  // Shuffle the building order so the same building doesn't always go first.
  const lists = shuffle([...groups.values()], random);

  const limit = Math.max(0, Math.min(count, pool.length));
  const picked = [];
  while (picked.length < limit) {
    for (const list of lists) {
      if (list.length > 0 && picked.length < limit) {
        picked.push(list.shift());
      }
    }
  }
  return picked;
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
    storage.setItem(taskListKey, JSON.stringify(tracker.toSaveData()));
  } catch (e) {
    console.warn("Failed to save player's progress." + e.message);
  }
}

export function loadOrCreateTracker(
  pool,
  count,
  storage = globalThis.localStorage,
) {
  try {
    const saved = JSON.parse(storage.getItem(taskListKey));
    if (saved && Array.isArray(saved.taskIds)) {
      const tasks = saved.taskIds
        .map((id) => pool.find((t) => t.id === id))
        .filter(Boolean);
      if (tasks.length > 0)
        return createTaskTracker(tasks, saved.doneIds ?? []);
    }
  } catch (e) {
    console.warn(
      "Was unable to load player's saved progress, new tracker created." +
        e.message,
    );
  }
  const fresh = createTaskTracker(pickTasks(pool, count));
  saveTracker(fresh, storage);
  return fresh;
}
