//This file initializes the task tracker, registers the map/building screens with the router
//and displays the map - it's the starting point for our game
import { taskPool } from "./data/tasks.js";
import {
  registerScreen,
  showScreen,
  registerAction,
  refresh,
} from "./lib/router.js";
import { loadOrCreateTracker, saveTracker } from "./lib/taskStore.js";
import { renderMapScreen, renderBuildingScreen } from "./ui/mapScreen.js";
import { takeSnapshot } from "./lib/snapshot.js";
import "./screens/greenStreet.js";
import "./screens/krannert.js";
import "./screens/library.js";
import "./screens/isr.js";
import "./screens/scrapbook.js";
import "./screens/start.js";
import "./screens/travel.js";

const tracker = loadOrCreateTracker(taskPool, 4);
const debug = new URLSearchParams(location.search).has("debug");

registerScreen("map", () => renderMapScreen({ tracker, debug }));
registerScreen("building", ({ id }) => renderBuildingScreen({ tracker, id }));
registerAction("snapshot", (button) => {
  const buildingId = button.dataset.buildingid;
  const sceneId = button.dataset.sceneid;
  if (takeSnapshot(buildingId, sceneId)) {
    const snapshot = {
      buildingID: buildingId,
      sceneID: sceneId,
    };
    tracker.completeFromSnapshot(snapshot);
    saveTracker(tracker);
    if (tracker.isComplete()) {
      showScreen("scrapbook", { finished: true });
    } else {
      refresh();
    }
  }
});

showScreen("start");
