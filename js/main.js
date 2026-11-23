//This file initializes the task tracker, registers the map/building screens with the router
//and displays the map - it's the starting point for our game
import { taskPool } from "./data/tasks.js";
import { registerScreen, showScreen } from "./lib/router.js";
import { loadOrCreateTracker } from "./lib/taskStore.js";
import { renderMapScreen, renderBuildingScreen } from "./ui/mapScreen.js";
import "./screens/greenStreet.js";

const tracker = loadOrCreateTracker(taskPool, 4);
const debug = new URLSearchParams(location.search).has("debug");

registerScreen("map", () => renderMapScreen({ tracker, debug }));
registerScreen("building", ({ id }) => renderBuildingScreen({ tracker, id }));

showScreen("map");
