// Loading transition between the map and a building.
import { registerScreen, registerAction, showScreen } from "../lib/router.js";
import { renderLoadingScreen, WALK_MS } from "../ui/loadingScreen.js";

// The router can now show a screen called "loading".
registerScreen("loading", ({ label }) => renderLoadingScreen({ label }));

let traveling = false; // true while the loading screen is showing

registerAction("travel", (button) => {
  if (traveling) return; // ignore double-clicks
  traveling = true;

  // Read where to go from the clicked hotspot's data- attributes.
  const { screen, id, label } = button.dataset;

  // push: false keeps the loading screen out of the Back history.
  showScreen("loading", { label: `Heading to ${label}!` }, { push: false });
  setTimeout(() => {
    traveling = false;
    showScreen(screen, { id }); // pushed normally, so Back returns to the map
  }, WALK_MS);
});
