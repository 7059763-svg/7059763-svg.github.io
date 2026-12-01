function moveScenery() {
  // TODO 2: Move background scenery based on current level speed
 
  for (var i = 0; i < scenery.building.instances.length; i++) {
    var buildingInstance = scenery.building.instances[i];
    buildingInstance.x += buildingInstance.speedX + currentLevel.speed;

    if (buildingInstance.x + buildingInstance.width < 0) {
      buildingInstance.x = scenery.building.loopWidth;
    }
  }

  for (var i = 0; i < scenery.lamp.instances.length; i++) {
    var lampInstance = scenery.lamp.instances[i];
    lampInstance.x += lampInstance.speedX + currentLevel.speed;

    if (lampInstance.x + lampInstance.width < 0) {
      lampInstance.x = scenery.lamp.loopWidth;
    }
  }
}



function generateLevel() {
  // TODO 3: Generate the current level's game objects
  for (var i = 0; i < currentLevel.gameObjects.length; i++) {
    var gameObject = currentLevel.gameObjects[i];
    create(gameObject);
  }
}

function create(obj) {
  // TODO 4: Create a game object based on its type and kind
  if (obj.type === "obstacle") {
    // Call the obstacle creation function listed in README.md (e.g., createObstacle(obj))
  } else if (obj.type === "enemy") {
    // Call the enemy creation function listed in README.md
  } else if (obj.type === "reward") {
    // Call the reward creation function listed in README.md
  }
}

function filterObjects(type) {
  // TODO 5: Return only the game objects of the specified type
   var matchingObjects = [];

  for (var i = 0; i < gameObjects.length; i++) {
    if (gameObjects[i].type === type) {
      matchingObjects.push(gameObjects[i]);
    }
  }

  return matchingObjects;
}

function moveGameObjects(objectList) {
  // TODO 6: Move all game objects of a single type based on speeds
  for (var i = 0; i < objectList.length; i++) {
    var currentObject = objectList[i];
    currentObject.x += currentObject.speed;
    currentObject.x -= levelSpeed;
  }
}

function handleProjectileCollisions() {
  // TODO 8: Handle collisions between projectiles and enemies
  
}

function handleHallebotGenericCollisions() {
  // TODO 9: Handle collisions between Hallebot and game objects
}

function triggerLevelTransition() {
  // TODO 10: Transition to the next level or show win screen
}
