import {
  isSceneInCollection,
  loadSnapshots,
  takeSnapshot,
} from "../js/lib/snapshot.js";
const buildingPlaceholderID = "Krannert";
const scenePlaceholderID = "k_dance";
const button = document.querySelector("#cam-button");
const doneText = document.querySelector("#done-text");

//automatically display Done for a returning player upon page load
const collection = loadSnapshots();
if (isSceneInCollection(collection, scenePlaceholderID)) {
  showSnapshotTaken();
}

button.addEventListener("click", () => {
  if (takeSnapshot(buildingPlaceholderID, scenePlaceholderID)) {
    showSnapshotTaken();
  } else {
    showSnapshotTaken();
  }
});

//hides the camera button, will show the text that a snapshot was taken
function showSnapshotTaken() {
  doneText.hidden = false;
  button.hidden = true;
}
