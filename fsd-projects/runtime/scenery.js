// === SCENERY CREATION ===

/* Important Note:
    The background images will be drawn in order from top to bottom, so put the ones in the far background first, then work forward. Note that none of the background images can go in front of Hallebot.
*/

// TODO 1: Create more scenery instances
const scenery = {
  moon: {
    imageUrl: "images/backgrounds/moon.png",
    loopWidth: 0,
    instances: [{ x: 100, y: 175, width: 150, height: 150 }],
  },
  building: {
    imageUrl: "images/backgrounds/building.png",
    loopWidth: 1400,
    instances: [
      {x: 100, width: 80, height: 220, speedX: -1 },
      {x: 400, width: 100, height: 300, speedX: -2},
      {x: 750, width: 120, height: 350, speedX: -2},
      {x: 1100, width: 90, height: 260, speedX: -1},
    ],
  },
  lamp: {
    imageUrl: "images/backgrounds/lamp.png",
    loopWidth: 1400,
    instances: [
      { x:200, width: 50, height:150, speedX: -2},
      { x: 600, width: 45, height: 135, speedX: -1},
      { x: 1000, width: 55, height:165, speedX: -2},
      { x: 1300, width: 40, height: 120, speedX: -1}
    ],
  },
};
