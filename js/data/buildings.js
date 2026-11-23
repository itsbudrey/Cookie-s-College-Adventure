
/*
 * buildings.js
 *
 * Stores information about each location on the campus map.
 *
 * id: Unique identifier for the location.
 * label: Name displayed to the player.
 * screen: Router screen to open when clicked.
 * bg: Background image for the location.
 * hover: Image displayed when hovering over the map.
 * box: Clickable hotspot position, in percentages.
 */

export const buildings = [
  {
    id: "Krannert",
    label: "Krannert Center",

    // Opens the generic building screen.
    screen: "building",

    bg: "images/krannert-bg.webp",
    hover: "images/map-hover-krannert.webp",

    box: {
      left: 7,
      top: 37,
      width: 25,
      height: 22
    }
  },

  {
    id: "Main Library",
    label: "Main Library",

    screen: "building",

    bg: "images/main-library-bg.webp",
    hover: "images/map-hover-main-library.webp",

    box: {
      left: 65.5,
      top: 10.5,
      width: 20.5,
      height: 23
    }
  },

  {
    id: "ISR",
    label: "ISR Dining Hall",

    screen: "building",

    bg: "images/isr-bg.webp",
    hover: "images/map-hover-isr.webp",

    box: {
      left: 8,
      top: 61.5,
      width: 23,
      height: 24
    }
  },

  {
    id: "Green Street",
    label: "Green Street",

    // Unlike the other locations, Green Street
    // has its own interactive adventure.
    screen: "street",

    bg: "images/green-street-bg.webp",
    hover: "images/map-hover-green-street.webp",

    box: {
      left: 66.5,
      top: 55,
      width: 23.5,
      height: 33
    }
  }
];
