
/*
 * js/lib/router.js
 *
 * PURPOSE:
 * Controls navigation between all game screens.
 *
 * Every screen is registered with a name and a render function.
 * The router handles:
 * 1. Showing screens
 * 2. Tracking navigation history
 * 3. Going back one screen
 * 4. Restarting at the campus map
 * 5. Refreshing the current screen
 * 6. Toggling Cookie's speech bubble
 * 7. Assigning Screen IDs
 */

// The main HTML container where screens appear.
const app = document.getElementById("app");

// Store all registered screen functions.
// Example: "map" -> renderMapScreen(...)
const screens = new Map();

// Store navigation history.
// Each entry looks like:
// { name: "street", params: { id: "green-street" } }
const history = [];

/*
 * SCREEN IDs
 *
 * Give each major screen a consistent ID.
 * These IDs are useful for debugging and testing.
 */
const SCREEN_IDS = {
  map: "000",
  street: "001",
  cuisines: "002",
  shops: "003",
  cafes: "004",
};

/*
 * Cuisine-specific restaurant screen IDs.
 *
 * These names must match the cuisine names
 * in js/data/greenStreet.js.
 */
const CUISINE_SCREEN_IDS = {
  Indian: "005",
  Chinese: "006",
  American: "007",
  Mexican: "008",
};

/*
 * getScreenId()
 *
 * Return a unique identifier for the current screen.
 */
export function getScreenId(name, params = {}) {

  // Each cuisine's restaurant list has its own ID.
  if (name === "restaurants") {
    return (
      CUISINE_SCREEN_IDS[params.cuisine] ??
      `restaurants_${params.cuisine ?? "unknown"}`
    );
  }

  // Each final location has a unique result ID.
  if (name === "visit") {
    return `result_${params.id ?? "unknown"}`;
  }

  // Each campus building has its own screen ID.
  if (name === "building") {
    return `building_${params.id ?? "unknown"}`;
  }

  // Otherwise use the regular screen ID.
  return SCREEN_IDS[name] ?? name;
}

/*
 * registerScreen()
 *
 * Connect a screen name to its rendering function.
 *
 * Example:
 * registerScreen("map", () => renderMapScreen(...));
 */
export function registerScreen(name, render) {
  screens.set(name, render);
}

/*
 * showScreen()
 *
 * Display a screen inside #app.
 *
 * name: screen to open
 * params: information passed to the screen
 * push: whether to add it to navigation history
 */
export function showScreen(
  name,
  params = {},
  { push = true } = {}
) {

  // Find the screen's rendering function.
  const render = screens.get(name);

  // Prevent navigation to unregistered screens.
  if (!render) {
    console.error(`Unknown screen: "${name}"`);
    return;
  }

  // Generate the HTML before changing history.
  const html = render(params);

  // Save this screen in navigation history.
  if (push) {
    history.push({ name, params });
  }

  // Store the current Screen ID on #app.
  app.dataset.screenId = getScreenId(name, params);

  // Display the screen.
  app.innerHTML = html;

  // Start at the top of the new screen.
  window.scrollTo(0, 0);
}

/*
 * goBack()
 *
 * Return to the previous screen.
 *
 * Example:
 * map -> street -> shops -> visit
 *
 * Back from visit returns to shops.
 */
export function goBack() {

  // If there is no previous screen, stay here.
  if (history.length <= 1) {
    return;
  }

  // Remove the current screen.
  history.pop();

  // Find the previous screen.
  const previous = history[history.length - 1];

  // Display it WITHOUT adding another history entry.
  showScreen(previous.name, previous.params, {
    push: false,
  });
}

/*
 * restart()
 *
 * Clear all navigation history
 * and return to the campus map.
 */
export function restart() {

  // Remove previous navigation history.
  history.length = 0;

  // Show the campus map as the new starting screen.
  showScreen("map");
}

/*
 * refresh()
 *
 * Re-render the current screen without
 * creating a new history entry.
 */
export function refresh() {

  const current = history[history.length - 1];

  if (!current) {
    return;
  }

  showScreen(current.name, current.params, {
    push: false,
  });
}

/*
 * getPath()
 *
 * Return Screen IDs for the current navigation path.
 *
 * Example:
 * ["000", "001", "003", "result_GS001"]
 */
export function getPath() {
  return history.map(({ name, params }) => {
    return getScreenId(name, params);
  });
}

/*
 * GLOBAL CLICK HANDLER
 *
 * Instead of adding click listeners to every button,
 * listen for clicks inside #app.
 *
 * This works even when screens are replaced using
 * innerHTML.
 */
app.addEventListener("click", (event) => {

  /*
   * PART 1: Handle action buttons.
   *
   * Examples:
   * data-action="back"
   * data-action="restart"
   * data-action="toggle-bubble"
   */
  const actionButton = event.target.closest(
    "[data-action]"
  );

  if (actionButton) {

    const action = actionButton.dataset.action;

    if (action === "back") {
      goBack();
    }

    else if (action === "restart") {
      restart();
    }

    else if (action === "toggle-bubble") {

      // Find Cookie's speech bubble on the current screen.
      const bubble = app.querySelector(".map-bubble");

      // Show or hide the bubble.
      bubble?.classList.toggle("is-hidden");
    }

    // Don't also process this click as screen navigation.
    return;
  }

  /*
   * PART 2: Handle navigation buttons.
   *
   * Example HTML:
   *
   * <button
   *   data-screen="street"
   *   data-id="green-street">
   *   Green Street
   * </button>
   */
  const navigationButton = event.target.closest(
    "[data-screen]"
  );

  // If the click wasn't on a navigation button, stop.
  if (!navigationButton) {
    return;
  }

  /*
   * Read the button's data attributes.
   *
   * Example:
   * data-screen="visit"
   * data-id="GS001"
   *
   * screen = "visit"
   * params = { id: "GS001" }
   */
  const { screen, ...params } = navigationButton.dataset;

  // Navigate to the requested screen.
  showScreen(screen, params);
});
