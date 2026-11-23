
/*
 * js/lib/router.js
 *
 * PURPOSE:
 * This file controls navigation throughout
 * Cookie's Campus Quest.
 *
 * Responsibilities:
 *
 * 1. Import Screen IDs from data/ids.js.
 * 2. Register all game screens.
 * 3. Display the correct screen.
 * 4. Keep track of navigation history.
 * 5. Handle the Back button.
 * 6. Handle Restart (return to campus map).
 * 7. Refresh the current screen.
 * 8. Toggle Cookie's speech bubble.
 * 9. Track the player's path using Screen IDs.
 *
 * IMPORTANT:
 * Screen IDs are NOT defined inside this file.
 * They come from ../data/ids.js so that
 * the entire project uses the same IDs.
 */

// ==========================================
// IMPORT SCREEN IDs
// ==========================================

// Import the shared Screen IDs and cuisine information.
//
// SCREEN_IDS:
// Stores IDs for major screens such as
// map, street, cuisines, shops, and cafes.
//
// CUISINES:
// Stores cuisine information, including
// the Screen ID for each cuisine.
import {
  SCREEN_IDS,
  CUISINES
} from "../data/ids.js";


// ==========================================
// GAME CONTAINER AND NAVIGATION STORAGE
// ==========================================

// Find the main game container in index.html.
//
// index.html contains:
// <div id="app"></div>
//
// Every screen is displayed inside this element.
const app = document.getElementById("app");


// Store all registered screens.
//
// Example:
// "map" -> renderMapScreen
// "street" -> Green Street rendering function
//
// Map() is a JavaScript collection that
// stores key-value pairs.
const screens = new Map();


// Store the screens the player has visited.
//
// Example:
// [
//   { name: "map", params: {} },
//   { name: "street", params: {} },
//   { name: "shops", params: {} }
// ]
//
// This lets the Back button return to
// the previously visited screen.
const navStack = [];


// ==========================================
// 1. GET SCREEN ID
// ==========================================

/*
 * getScreenId(name, params)
 *
 * PURPOSE:
 * Return the correct Screen ID for a screen.
 *
 * name:
 * The screen being displayed.
 *
 * params:
 * Extra information about the screen.
 *
 * Examples:
 *
 * getScreenId("map")
 * -> SCREEN_IDS.map
 *
 * getScreenId("restaurants", {
 *   cuisine: "Indian"
 * })
 * -> CUISINES.Indian.screenId
 *
 * getScreenId("visit", {
 *   id: "GS004"
 * })
 * -> "SC_RESULT_GS004"
 */

export function getScreenId(name, params = {}) {

  // Restaurant screens have cuisine-specific IDs.
  //
  // Example:
  // CUISINES["Indian"].screenId
  //
  // This keeps the cuisine Screen IDs
  // in data/ids.js rather than router.js.
  if (name === "restaurants") {

    return (
      CUISINES[params.cuisine]?.screenId
      ?? "SC_RESTAURANTS_OTHER"
    );
  }


  // Every final visited location has
  // its own unique result Screen ID.
  //
  // Example:
  // id = "GS004"
  // returns "SC_RESULT_GS004"
  if (name === "visit") {

    return `SC_RESULT_${params.id ?? "UNKNOWN"}`;
  }


  // Campus buildings also need unique IDs.
  //
  // Example:
  // id = "main-library"
  // returns "SC_BUILDING_main-library"
  if (name === "building") {

    return `SC_BUILDING_${params.id ?? "UNKNOWN"}`;
  }


  // For regular screens, get the ID
  // directly from data/ids.js.
  //
  // Examples:
  // SCREEN_IDS.map
  // SCREEN_IDS.street
  // SCREEN_IDS.shops
  //
  // If the screen is not found, return
  // its name as a fallback.
  return SCREEN_IDS[name] ?? name;
}


// ==========================================
// 2. REGISTER A SCREEN
// ==========================================

/*
 * registerScreen(name, render)
 *
 * PURPOSE:
 * Tell the router that a screen exists.
 *
 * name:
 * The name used to navigate to the screen.
 *
 * render:
 * A function that returns the screen's HTML.
 *
 * Example from main.js:
 *
 * registerScreen("map", () => {
 *   return renderMapScreen({ tracker, debug });
 * });
 *
 * The router now knows how to display "map".
 */

export function registerScreen(name, render) {

  // Save the rendering function
  // under the screen's name.
  screens.set(name, render);
}


// ==========================================
// 3. DISPLAY A SCREEN
// ==========================================

/*
 * showScreen(name, params, options)
 *
 * PURPOSE:
 * Display the requested screen inside #app.
 *
 * name:
 * Which screen to display.
 *
 * params:
 * Extra information passed to that screen.
 *
 * push:
 * Whether to add the screen to history.
 *
 * Example:
 *
 * showScreen("street");
 *
 * Example with parameters:
 *
 * showScreen("building", {
 *   id: "main-library"
 * });
 */

export function showScreen(
  name,
  params = {},
  { push = true } = {}
) {

  // Find the rendering function for this screen.
  const render = screens.get(name);


  // If the screen was never registered,
  // print an error and stop navigation.
  //
  // Example:
  // showScreen("unknown");
  //
  // Console:
  // Unknown screen: "unknown"
  if (!render) {

    console.error(`Unknown screen: "${name}"`);

    return;
  }


  // Call the screen's rendering function.
  //
  // This creates the HTML that will be
  // displayed inside the game container.
  const html = render(params);


  // Add this screen to navigation history
  // unless we are simply going back or refreshing.
  if (push) {

    navStack.push({
      name,
      params
    });
  }


  // Set the Screen ID on the app container.
  //
  // Example:
  // <div id="app" data-screen-id="SC_STREET">
  //
  // Useful for debugging and tracking.
  app.dataset.screenId = getScreenId(name, params);


  // Replace the current screen with the new HTML.
  //
  // This is how the game switches screens
  // without loading a new HTML page.
  app.innerHTML = html;


  // Scroll to the top when changing screens.
  window.scrollTo(0, 0);
}


// ==========================================
// 4. BACK BUTTON
// ==========================================

/*
 * goBack()
 *
 * PURPOSE:
 * Return to the previously visited screen.
 *
 * Example:
 *
 * Campus Map
 *    ↓
 * Green Street
 *    ↓
 * Shops
 *    ↓
 * Target
 *
 * Clicking Back:
 *
 * Target -> Shops
 *
 * Clicking Back again:
 *
 * Shops -> Green Street
 *
 * Clicking Back again:
 *
 * Green Street -> Campus Map
 */

export function goBack() {

  // If there is only one screen in history,
  // there is nowhere to go back.
  //
  // Stay on the current screen.
  if (navStack.length <= 1) {

    return;
  }


  // Remove the current screen from history.
  navStack.pop();


  // Find the previous screen.
  const previous = navStack.at(-1);


  // Display the previous screen.
  //
  // push: false is VERY important.
  //
  // It prevents the previous screen from
  // being added to history again.
  showScreen(
    previous.name,
    previous.params,
    { push: false }
  );
}


// ==========================================
// 5. RESTART BUTTON
// ==========================================

/*
 * restart()
 *
 * PURPOSE:
 * Restart Cookie's adventure at the campus map.
 *
 * IMPORTANT CHANGE:
 *
 * Original Green Street router:
 * showScreen("home");
 *
 * Integrated campus game:
 * showScreen("map");
 *
 * The campus map is now the starting screen.
 */

export function restart() {

  // Clear the player's navigation history.
  navStack.length = 0;


  // Start a new navigation history
  // beginning at the campus map.
  showScreen("map");
}


// ==========================================
// 6. REFRESH CURRENT SCREEN
// ==========================================

/*
 * refresh()
 *
 * PURPOSE:
 * Re-render the current screen without
 * changing the navigation history.
 *
 * This is useful when the game data changes
 * and the current screen needs updating.
 */

export function refresh() {

  // Get the screen currently being displayed.
  const current = navStack.at(-1);


  // If there is no current screen, stop.
  if (!current) {

    return;
  }


  // Re-render the same screen.
  //
  // push: false prevents a duplicate
  // history entry.
  showScreen(
    current.name,
    current.params,
    { push: false }
  );
}


// ==========================================
// 7. GET PLAYER'S NAVIGATION PATH
// ==========================================

/*
 * getPath()
 *
 * PURPOSE:
 * Return the Screen IDs of all screens
 * the player has visited in the current path.
 *
 * Example:
 *
 * [
 *   "SC_MAP",
 *   "SC_STREET",
 *   "SC_SHOPS",
 *   "SC_RESULT_GS004"
 * ]
 *
 * The exact values depend on data/ids.js.
 *
 * This can later be used for the scrapbook
 * or other progress-tracking features.
 */

export const getPath = () => {

  // Convert every history entry
  // into its corresponding Screen ID.
  return navStack.map(({ name, params }) => {

    return getScreenId(name, params);
  });
};


// ==========================================
// 8. GLOBAL CLICK HANDLER
// ==========================================

/*
 * Instead of attaching separate click
 * listeners to every screen, we listen
 * for clicks inside #app.
 *
 * This is called EVENT DELEGATION.
 *
 * It works even when app.innerHTML changes.
 *
 * There are two types of buttons:
 *
 * 1. Action buttons
 *    data-action="back"
 *    data-action="restart"
 *    data-action="toggle-bubble"
 *
 * 2. Navigation buttons
 *    data-screen="street"
 *    data-screen="shops"
 *    data-screen="building"
 */

app.addEventListener("click", (event) => {


  // ----------------------------------------
  // PART A: ACTION BUTTONS
  // ----------------------------------------

  // Check whether the clicked element
  // is inside a button with data-action.
  const actionButton = event.target.closest(
    "[data-action]"
  );


  // If this is an action button,
  // determine which action to perform.
  if (actionButton) {

    const action = actionButton.dataset.action;


    // BACK BUTTON
    //
    // Example HTML:
    // <button data-action="back">Back</button>
    if (action === "back") {

      goBack();
    }


    // RESTART BUTTON
    //
    // Example HTML:
    // <button data-action="restart">Home</button>
    else if (action === "restart") {

      restart();
    }


    // COOKIE SPEECH BUBBLE
    //
    // Example HTML:
    // <button data-action="toggle-bubble">Cookie</button>
    else if (action === "toggle-bubble") {

      // Find Cookie's speech bubble
      // on the current screen.
      const bubble = app.querySelector(
        ".map-bubble"
      );


      // If the bubble exists, toggle
      // its hidden CSS class.
      bubble?.classList.toggle("is-hidden");
    }


    // Stop here so the click is not also
    // processed as screen navigation.
    return;
  }


  // ----------------------------------------
  // PART B: SCREEN NAVIGATION BUTTONS
  // ----------------------------------------

  // Check whether the clicked element
  // is inside something with data-screen.
  const navigationButton = event.target.closest(
    "[data-screen]"
  );


  // If this isn't a navigation button,
  // there is nothing to do.
  if (!navigationButton) {

    return;
  }


  // Read the data attributes from the button.
  //
  // Example HTML:
  //
  // <button
  //   data-screen="building"
  //   data-id="main-library"
  // >
  //   Main Library
  // </button>
  //
  // This produces:
  //
  // screen = "building"
  // params = { id: "main-library" }
  const {
    screen,
    ...params
  } = navigationButton.dataset;


  // Navigate to the requested screen.
  showScreen(screen, params);
});
