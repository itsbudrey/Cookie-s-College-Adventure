import { registerScreen, registerAction } from "../lib/router.js";
import {
  loadSnapshots,
  sortSnapshots,
  formatTimestamp,
  snapshotCollectionKey,
} from "../lib/snapshot.js";
import { page, esc } from "../ui/screenParts.js";
import { buildings } from "../data/buildings.js";
import { taskPool } from "../data/tasks.js";
import { taskListKey } from "../lib/taskStore.js";
import { SCENE_ID_TO_IMAGE_PATH } from "../data/sceneImages.js";
registerAction("play-again", () => {
  localStorage.removeItem(taskListKey);
  localStorage.removeItem(snapshotCollectionKey);
  location.reload();
});
registerScreen("scrapbook", ({ finished = false }) => {
  const sortedSnapshots = sortSnapshots(loadSnapshots());
  const snapshotHTML = sortedSnapshots
    .map((snapshot) => {
      const building = buildings.find((b) => b.id === snapshot.buildingID);
      const task = taskPool.find((t) => t.sceneID === snapshot.sceneID);
      return `
        <div class="polaroid">
        <div class="tape"></div>
        <div class="scrapbook-memory-picture">
        ${building === undefined ? `🏫` : `<img src = "${esc(SCENE_ID_TO_IMAGE_PATH[snapshot.sceneID])}" alt="${esc(building.label)}">`}
        </div>
        <strong>
        ${esc(snapshot.buildingID)}:
        <br>
        ${esc(task?.caption ?? task?.text ?? snapshot.sceneID)}
        </strong>
        <p>
        ${formatTimestamp(snapshot.timestamp)}
        </p>
        </div>
        `;
    })
    .join("");
    let cookieSay;
  if (finished) {
    cookieSay = "You did it! 🎉 You completed your journey!";
  } else if (sortedSnapshots.length) {
    cookieSay =
      "What a journey we've had! Let's look at all the cool memories we've made!";
  } else {
    cookieSay = "No memories yet, let's go make some!";
  }
  return page({
    title: "Cookie's Scrapbook",
    say: cookieSay,
    scene: `<div class="scrapbook-title">
        <h1> Our Memories 🖼️ </h1> 
        <span> Let's go down memory lane! </span>
        </div>`,
    body: `<div class="scrapbook-spread">${
      sortedSnapshots.length
        ? snapshotHTML
        : `<div class="polaroid" "empty-memory">
        <div class="memory-picture">?</div>
        <strong>Memories on the way!</strong>
        </div>`.repeat(3)
    }</div> ${finished ? `<button class = "scrapbook-button" data-action="play-again"> Play Again 🔄 </button>` : ``}`,
  });
});
