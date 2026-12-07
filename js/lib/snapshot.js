const expectedBuildingsAndScenes = new Map(); //this temporarily stores info about the locations on the map and
//what 'scenes' can be accessed at each location
//using this to check the validity of inputs when creating snapshots
export const snapshotCollectionKey = "snapshot_collections"; //will be used for loading/saving storage
expectedBuildingsAndScenes.set("ISR", [
  "i_saporito",
  "i_fusion",
  "i_grillworks",
]);
expectedBuildingsAndScenes.set("Krannert", [
  "k_dance",
  "k_musical",
  "k_concert",
]);
expectedBuildingsAndScenes.set("Green Street", [
  "gs_cafe",
  "gs_shop",
  "gs_eat",
]);
expectedBuildingsAndScenes.set("Main Library", [
  "m_friends",
  "m_solo",
  "m_tech",
]);

export function createSnapshot(buildingID, sceneID) {
  if (!expectedBuildingsAndScenes.has(buildingID)) {
    throw new Error("Parameter: " + buildingID + " is not a building!");
  } else if (!expectedBuildingsAndScenes.get(buildingID).includes(sceneID)) {
    for (const [key, value] of expectedBuildingsAndScenes) {
      if (value.includes(sceneID)) {
        throw new Error(
          "Both the sceneID and buildingID are valid, but the wrong building was passed -> Building: " +
            buildingID +
            " Scene: " +
            sceneID +
            ". Correct building is: " +
            key +
            ".",
        );
      }
    }
    throw new Error(
      "Parameter: " +
        sceneID +
        " is not a scene at " +
        buildingID +
        " or in the map!",
    );
  }
  //factory function - builds an new object every time it is called
  const snapshot = {}; //this creates an empty object whose members we can easily initialize below
  snapshot.buildingID = buildingID;
  snapshot.sceneID = sceneID;
  snapshot.timestamp = Date.now();

  return snapshot;
}

export function isSceneInCollection(snapshots, sceneID) {
  //checks if the passed in collection of snapshots has any snapshots with the specific sceneID
  //has a snapshot been taken here already, basically?
  if (!Array.isArray(snapshots)) {
    //checks that snapshots is a valid array
    throw new Error("snapshots is not an array!");
  }
  const hasID = (snapshot) => snapshot.sceneID === sceneID;
  return snapshots.some(hasID);
}

//this function takes the collection of snapshots and will save them to localstorage
export function saveSnapshots(snapshots) {
  //we should check if it is an array first too
  if (!Array.isArray(snapshots)) {
    throw new Error("snapshots is not an array!");
  }
  const toStore = JSON.stringify(snapshots); //serializing the array - converting it to text
  localStorage.setItem(snapshotCollectionKey, toStore); //we are saving the collection of snapshots to local storage
}

export function loadSnapshots() {
  const toParse = localStorage.getItem(snapshotCollectionKey);
  if (toParse === null) return []; //if its a brand new player, an empty array will get returned
  try {
    const parsed = JSON.parse(toParse); //this will parse the string to an array so we can pass it to isSceneInCollection
    if (!Array.isArray(parsed)) {
      console.error("saved snapshot data is not an array, starting fresh!");
      return [];
    }
    return parsed;
  } catch (e) {
    console.error(
      "Saved text was corrupted somehow, cannot be parsed. Error: " + e.message,
    );
    return [];
  }
}

//returns true if a new snapshot is created and saved
//returns false if the snapshot already exists
export function takeSnapshot(buildingID, sceneID) {
  const loaded = loadSnapshots(); //get the current collection of snapshots
  //try to make a new snapshot from the given buildingID, and sceneID
  const newSnapshot = createSnapshot(buildingID, sceneID);
  if (isSceneInCollection(loaded, sceneID)) {
    //if the snapshot already exists, return false
    return false;
  }
  loaded.push(newSnapshot);
  saveSnapshots(loaded);
  return true;
}

//sorts snapshots by timestamp, in order of creation - oldest first
export function sortSnapshots(snapshots) {
  if (!Array.isArray(snapshots)) {
    throw new Error("snapshots is not an array!");
  }
  const snapshotsCopy = snapshots.toSorted((a, b) => a.timestamp - b.timestamp);
  return snapshotsCopy;
}

export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);

  return date.toLocaleString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}
