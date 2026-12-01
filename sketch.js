// ============================================================
// FROSTY FINGERS
// Main Game Code
// ============================================================



// ============================================================
// GLOBAL VARIABLES
// ============================================================

// Current screen
let screen = "title";

// -------------------------
// PIXEL ART / SPRITES
// -------------------------

let yetiSpriteSheet;
let currentYetiFrame = 0;
let vcrFont;

let dragonWingsImage;
let redBeanieImage;
let blueScarfImage;
let sunglassesImage;
let vikingHelmetImage;
let wizardHatImage;
let superheroCapeImage;
let goldenCrownImage;
let iceCrownImage;


//box shape
let redbox;
let greenbox;
let bluebox;
let redConeImage;
let greenTreeImage;
let blueSnowballImage;

// Popup message variables
let popupMessage = "";
let popupStartTime = 0;
let popupDuration = 2000;
let showPopup = false;

//td background
let towerDefenseMapImage;
let towerDefenseTreesImage;

//coords of shapes in shape sort game
const shapeSortSpawnPositions = [
  { x: 453, y: 122 },
  { x: 542, y: 101 },
  { x: 906, y: 150 },
  { x: 897, y: 228 },
  { x: 356, y: 392 },
  { x: 498, y: 410 },
  { x: 651, y: 349 },
  { x: 745, y: 417 },
  { x: 638, y: 488 },
  { x: 446, y: 461 },
  { x: 571, y: 241 },
  { x: 903, y: 359 },
  { x: 90, y: 395 },
  { x: 259, y: 409 },
  { x: 437, y: 344 }
];
// ============================================================
// WEBCAM / HAND TRACKING
// ============================================================

let webcam = null;

let webcamEnabled = false;

let webcamReady = false;


// MediaPipe
let handLandmarker = null;

let handTrackingReady = false;

let handLandmarks = [];

let lastVideoTime = -1;

let handTrackingBusy = false;


let shapeSortHandClosed = false;

let shapeSortHandGrabbed = false;

// -------------------------
// BUILDING HAND CONTROLS
// -------------------------

let buildingHandPinching = false;
let buildingHandGrabbed = false;

let buildingPinchReleaseStart = 0;

// Fingers must look released for this long
// before we actually drop the block
let buildingPinchReleaseDelay = 100;

// -------------------------
// PINCH DETECTION
// -------------------------

let indexPinching = false;
let middlePinching = false;
let ringPinching = false;
let pinkyPinching = false;

let pinchThreshold = 0.040;

// Finger only needs to move this far away
// before another pinch can register
let pinchReleaseThreshold = 0.040;


// -------------------------
// ICE AGE GESTURE
// -------------------------

let iceAgeGestureActive = false;

let iceAgeGestureStart = 0;

// Hold open hand for 1 second
let iceAgeHoldTime = 1000;

let iceAgeGestureUsed = false;

// -------------------------
// PLAYER DATA
// -------------------------

// -------------------------
// GAME REWARDS
// -------------------------

const GAME_COMPLETION_REWARD = 50;
const AD_GEM_REWARD = 5;

// Starting gems for testing
let gems = 500;

// Cosmetics the player owns
let ownedCosmetics = ["Red Beanie", "Golden Crown", "Superhero Cape", "Dragon Wings", "Blue Scarf", "Viking Helmet", "Wizard Hat", "Sunglasses", "Ice Crown"];


// Cosmetics currently equipped
let equippedCosmetics = {
  hat: "none",
  face: "none",
  neck: "none",
  body: "none"
};

// Which cosmetic category we are currently looking at
let selectedCategory = "hat";


// -------------------------
// COSMETICS
// -------------------------

let cosmetics = [

  // COMMON
  {
    name: "Red Beanie",
    rarity: "common",
    type: "hat",
    sprite: null,
    frameWidth: 32,
    frameHeight: 64,
    offsetX: 0,
    offsetY: 40
  },

  {
    name: "Blue Scarf",
    rarity: "common",
    type: "neck",
    sprite: null,
    frameWidth: 32,
    frameHeight: 32,
    offsetX: 0,
    offsetY: 0
  },

  {
    name: "Sunglasses",
    rarity: "common",
    type: "face",
    sprite: null,
    frameWidth: 32,
    frameHeight: 32,
    offsetX: 0,
    offsetY: 0

  },


  // EPIC
  {
    name: "Viking Helmet",
    rarity: "epic",
    type: "hat",
    sprite: null,
    frameWidth: 32,
    frameHeight: 64,
    offsetX: 0,
    offsetY: 40
  },

  {
    name: "Wizard Hat",
    rarity: "epic",
    type: "hat",
    sprite: null,
    frameWidth: 32,
    frameHeight: 64,
    offsetX: 0,
    offsetY: -128
  },

  {
    name: "Superhero Cape",
    rarity: "epic",
    type: "body",
    sprite: null,
    frameWidth: 32,
    frameHeight: 32,
    offsetX: 0,
    offsetY: 0
  },


  // LEGENDARY
  {
    name: "Golden Crown",
    rarity: "legendary",
    type: "hat",
    sprite: null,
    frameWidth: 32,
    frameHeight: 64,
    offsetX: 0,
    offsetY: -128
  },

  {
    name: "Ice Crown",
    rarity: "legendary",
    type: "hat",
    sprite: null,
    frameWidth: 32,
    frameHeight: 64,
    offsetX: 0,
    offsetY: 0
  },

  {
    name: "Dragon Wings",
    rarity: "legendary",
    type: "body",
    sprite: null,

    frameWidth: 96,
    frameHeight: 32,

    offsetX: 0,
    offsetY: 0
  }
];

// ============================================================
// Shop and Icebox Variables
// ============================================================

let shopBackground;
let shopStand;
let theGOAT;
let normalBoxImage;
let epicBoxImage;
let legendaryBoxImage;

// -------------------------
// ICEBOX OPENING
// -------------------------

let boxReward;
let displayedCosmetic;

let boxOpening = false;
let boxFinished = false;

let lastSwitchTime = 0;
let switchDelay = 50;

let numberOfSwitches = 0;
let maxSwitches = 25;

//variable for the background image
let mainScreenBackground;
let settingsBackground;

// -------------------------
// AUDIO SETTINGS
// -------------------------

let musicVolume = 0.5;
let effectsVolume = 0.5;
let musicSlider;
let effectsSlider;
let musicTrack;
let gameCanvas;

//Shape sort click sound effect
let shapeSortClickSound;

//game win yay sound effect
let shapeSortYaySound;

// -------------------------
// TOWER DEFENSE
// -------------------------

let tdEnemies = [];
let tdInitialized = false;
let tdPaused = false;
let tdPauseStartTime = 0;
// -------------------------
// TOWER DEFENSE ENEMY SPRITES
// -------------------------

let tdEnemySprites = {
  goblin: {
    left: null,
    right: null
  },

  slime: {
    left: null,
    right: null
  },

  spirit: {
    left: null,
    right: null
  },

  wraith: {
    left: null,
    right: null
  }
};

// ============================================================
// PLAYER INPUT
// ============================================================

// Current targeting position
let playerPointerX = 0;
let playerPointerY = 0;

// For now we use the mouse.
// Later this will become "hand".
let playerInputMode = "mouse";

// -------------------------
// ENDLESS MODE
// -------------------------

let tdEndlessMode = false;

let tdHighestRound = 1;

// -------------------------
// YETI HEALTH
// -------------------------

let tdYetiMaxHealth = 100;
let tdYetiHealth = 100;

let tdGameOver = false;

// -------------------------
// TOWER DEFENSE WAVES
// -------------------------

let tdRound = 1;
let tdEnemiesToSpawn = 0;
let tdEnemiesSpawned = 0;
let tdLastSpawnTime = 0;
let tdSpawnDelay = 1200;
let tdWaveActive = false;
let tdNextRoundTime = 0;
let tdRoundDelay = 2000;

//revive cost
let tdReviveCost = 50;

//rounds
let tdMaxRounds = 5;

let tdVictory = false;

let tdVictoryRewardGiven = false;

let tdVictoryGemReward =
  GAME_COMPLETION_REWARD;

let tdSwordSprite;
let tdIceSpikeSprite;
let tdLightningSprite;
let tdTornadoSprite;

// ============================================================
// TOWER DEFENSE ENEMY TYPES
// ============================================================

const tdEnemyTypes = {

  goblin: {
    name: "Armored Goblin",
    requiredAttack: "index",
    health: 3,
    speed: 1.5,
    color: "#6B8E23"
  },

  slime: {
    name: "Ice Slime",
    requiredAttack: "middle",
    health: 2,
    speed: 1.2,
    color: "#4FC3F7"
  },

  spirit: {
    name: "Ice Spirit",
    requiredAttack: "ring",
    health: 2,
    speed: 2.2,
    color: "#9C6ADE"
  },

  wraith: {
    name: "Wraith",
    requiredAttack: "pinky",
    health: 3,
    speed: 1.8,
    color: "#555577"
  }



};

// -------------------------
// TOWER DEFENSE COMBAT
// -------------------------

let tdTargetEnemy = null;

let tdAttackEffect = null;
let tdAttackEffectStart = 0;
let tdAttackEffectDuration = 300;

let tdKills = 0;

// -------------------------
// ICE AGE
// -------------------------

let tdIceAgeCharge = 0;

let tdIceAgeKillsNeeded = 10;

let tdIceAgeEffect = false;

let tdIceAgeEffectStart = 0;

let tdIceAgeEffectDuration = 1200;

// -------------------------
// ENEMY ATTACK SLOTS
// -------------------------

let tdAttackSlots = [

  // Far left
  { x: 420, y: 195, enemy: null },

  // Left-middle
  { x: 455, y: 215, enemy: null },

  // Center
  { x: 495, y: 225, enemy: null },

  // Right-middle
  { x: 535, y: 215, enemy: null },

  // Far right
  { x: 570, y: 195, enemy: null }

];

// ============================================================
// SHAPE SORT
// ============================================================

//background image
let shapeSortBackground;
let gamesBackground;
let buildingBackground;

let shapeSortShapes = [];
let shapeSortDragging = null;
let shapeSortWarningBox = null;
let shapeSortWarningStart = 0;
let shapeSortConfetti = [];
let shapeSortCompleted = false;
let shapeSortRewardGiven = false;
let shapeSortInitialized = false;

let shapeSortConfettiStartTime = 0;
let shapeSortConfettiDuration = 5000;


let confettiColor = [
  "#FF595E",
  "#FFCA3A",
  "#8AC926",
  "#1982C4",
  "#6A4C93"
];

const shapeSortBoxes = [
  { x: 113, y: 485, w: 260, h: 150, color: "#E63946", label: "RED" },
  { x: 389, y: 485, w: 260, h: 150, color: "#1982C4", label: "BLUE" },
  { x: 665, y: 485, w: 260, h: 150, color: "#2A9D55", label: "GREEN" }
];

class Confetti {

  constructor(_x, _y) {

    this.x = _x;
    this.y = _y;

    // Random horizontal movement
    this.xSpeed = random(-3, 3);

    // Shoot upward out of the box
    this.ySpeed = random(-9, -5);

    // Gravity
    this.gravity = 0.18;

    // Random size
    this.size = random(8, 18);

    // Random rotation
    this.angle = random(TWO_PI);
    this.spin = random(-0.15, 0.15);

    // Random confetti color
    this.color = random(confettiColor);
  }


  update() {

    // Move
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    // Gravity pulls it downward
    this.ySpeed += this.gravity;

    // Rotate
    this.angle += this.spin;
  }


  display() {

    push();

    translate(this.x, this.y);

    rotate(this.angle);

    fill(this.color);

    noStroke();

    rectMode(CENTER);

    rect(
      0,
      0,
      this.size,
      this.size / 2
    );

    pop();
  }


  isOffScreen() {

    return this.y > height + 30;
  }
}

function mouseDragged() {

  if (screen === "shapeSort") {

    shapeSortMouseDragged();

  }

  else if (screen === "building") {

    buildingMouseDragged();

  }
}


function mouseReleased() {

  if (screen === "shapeSort") {

    shapeSortMouseReleased();

  }

  else if (screen === "building") {

    buildingMouseReleased();

  }
}

// ============================================================
// BUILDING BLOCKS GAME
// ============================================================
let snowballImage;
let iceCubeImage;
let iceBrickImage;
let snowBlockImage;

let buildingNextId = 0;
let buildingItems = [];
let buildingDragging = null;

let buildingInstruction = null;

let buildingScore = 0;
let buildingGoal = 12;

let buildingCompleted = false;
let buildingRewardGiven = false;

let buildingMessage = "";
let buildingMessageStart = 0;
// CORRECT popup
let buildingCorrectPopup = false;
let buildingCorrectPopupStart = 0;
let buildingCorrectPopupDuration = 1000;

const BUILDING_ITEM_SIZE = 70;

// ============================================================
// PRELOAD
// ============================================================

function preload() {
  redbox = loadImage(
    "assets/item/red_box.png"
  );

  greenbox = loadImage(
    "assets/item/green_box.png"
  );

  bluebox = loadImage(
    "assets/item/blue_box.png"
  );

  redConeImage = loadImage(
    "assets/item/red_cone.png"
  );

  greenTreeImage = loadImage(
    "assets/item/green_tree.png"
  );

  blueSnowballImage = loadImage(
    "assets/item/blue_snowball.png"
  );

  musicTrack = loadSound(
    "assets/audio/background_music.mp3"
  );

  shopBackground = loadImage(
    "assets/yeti/shopBackground.png"
  );

  settingsBackground = loadImage(
    "assets/yeti/settingPage.jpg"
  );

  shopStand = loadImage(
    "assets/item/shopStand.png"
  );

  normalBoxImage = loadImage(
    "assets/item/normalBox.png"
  );

  epicBoxImage = loadImage(
    "assets/item/epicBox.png"
  );

  legendaryBoxImage = loadImage(
    "assets/item/legendaryBox.png"
  );

  theGOAT = loadImage(
    "assets/goat/goat.png"
  );

  shapeSortClickSound = loadSound(
    "assets/audio/shape_sort_click.mp3"
  );

  shapeSortYaySound = loadSound(
    "assets/audio/shape_sort_yay.mp3"
  );

  vcrFont = loadFont(
    "assets/font/VCR_OSD_MONO_1.001.ttf"
  );

  // Load the Yeti spritesheet
  yetiSpriteSheet = loadImage(
    "assets/yeti/yeti_sheet.png"
  );

  gamesBackground = loadImage(
    "assets/yeti/Games Background (FF).png"
  );



  // cosmetics
  // Load the Dragon Wings image
  dragonWingsImage = loadImage(
    "assets/cosmetics/dragon_wings.png"
  );

  // Load the Red Beanie image
  redBeanieImage = loadImage(
    "assets/cosmetics/red_beanie.png"
  );

  blueScarfImage = loadImage(
    "assets/cosmetics/blue_scarf.png"
  );

  sunglassesImage = loadImage(
    "assets/cosmetics/sunglasses.png"
  );

  vikingHelmetImage = loadImage(
    "assets/cosmetics/viking_helmet.png"
  );

  wizardHatImage = loadImage(
    "assets/cosmetics/wizard_hat.png"
  );
  // Load the Superhero Cape image
  superheroCapeImage = loadImage(
    "assets/cosmetics/superhero_cape.png"
  );

  // Load the Golden Crown image
  goldenCrownImage = loadImage(
    "assets/cosmetics/golden_crown.png"
  );

  iceCrownImage = loadImage(
    "assets/cosmetics/ice_crown.png"
  );

  // Load the Shape Sort background image
  shapeSortBackground = loadImage(
    "assets/yeti/sortgame.jpg"
  );

  // GOBLIN
  tdEnemySprites.goblin.left = loadImage(
    "assets/yeti/goblin_left.png"
  );

  tdEnemySprites.goblin.right = loadImage(
    "assets/yeti/goblin_right.png"
  );


  // SLIME
  tdEnemySprites.slime.left = loadImage(
    "assets/yeti/slime_left.png"
  );

  tdEnemySprites.slime.right = loadImage(
    "assets/yeti/slime_right.png"
  );


  // SPIRIT
  tdEnemySprites.spirit.left = loadImage(
    "assets/yeti/spirit_left.png"
  );

  tdEnemySprites.spirit.right = loadImage(
    "assets/yeti/spirit_right.png"
  );


  // WRAITH
  tdEnemySprites.wraith.left = loadImage(
    "assets/yeti/wraith_left.png"
  );

  tdEnemySprites.wraith.right = loadImage(
    "assets/yeti/wraith_right.png"
  );

  // ATTACKS
  tdSwordSprite = loadImage(
    "assets/yeti/sword.png"
  );

  tdIceSpikeSprite = loadImage(
    "assets/yeti/ice_spike.png"
  );

  tdLightningSprite = loadImage(
    "assets/yeti/lightning.png"
  );

  tdTornadoSprite = loadImage(
    "assets/yeti/tornado.gif"
  );

  // connect images to cosmetics
  // connect images to cosmetics
  cosmetics[0].sprite = redBeanieImage;
  cosmetics[1].sprite = blueScarfImage;
  cosmetics[2].sprite = sunglassesImage;
  cosmetics[3].sprite = vikingHelmetImage;
  cosmetics[4].sprite = wizardHatImage;
  cosmetics[5].sprite = superheroCapeImage;
  cosmetics[6].sprite = goldenCrownImage;
  cosmetics[7].sprite = iceCrownImage;
  cosmetics[8].sprite = dragonWingsImage;

  snowballImage = loadImage(
    "assets/building/snowball.png"
  );

  iceCubeImage = loadImage(
    "assets/building/ice_cube.png"
  );

  iceBrickImage = loadImage(
    "assets/building/ice_brick.png"
  );

  snowBlockImage = loadImage(
    "assets/building/snow_block.png"
  );
  buildingBackground = loadImage(
    "assets/background/building_background.jpg"
  );

  towerDefenseMapImage = loadImage(
    "assets/towerDefense/tower_defense_map.png"
  );

  towerDefenseTreesImage = loadImage(
    "assets/towerDefense/tower_defense_trees.png"
  );

}


// ============================================================
// SETUP
// ============================================================

function setup() {

  gameCanvas = createCanvas(1000, 700);

  // Keep pixel art sharp when enlarged
  noSmooth();

  // Prevent browser from blurring the canvas
  gameCanvas.elt.style.imageRendering = "pixelated";

  textFont(vcrFont);

  musicSlider = createSlider(0, 1, musicVolume, 0.01);
  effectsSlider = createSlider(0, 1, effectsVolume, 0.01);

  [musicSlider, effectsSlider].forEach((slider) => {
    slider.style("width", "300px");
    slider.style("accent-color", "#4A90C2");
    slider.input(updateAudioVolumes);
  });

  updateAudioVolumes();
  updateSettingsSlidersVisibility();

  //intiialize the background picture for the front page
  loadImage("assets/yeti/mainpage.png", img => {
    mainScreenBackground = img;
  });
}

// ============================================================
// DRAW
// ============================================================

function draw() {

  updateHandTracking();

  updatePlayerInput();

  updateGameHandControls();

  updateSettingsSlidersVisibility();

  if (screen === "title") {
    titleScreen();
  }

  else if (screen === "games") {
    gamesScreen();
  }

  else if (screen === "shop") {
    shopScreen();
  }

  else if (screen === "settings") {
    settingsScreen();
  }

  else if (screen === "customize") {
    customizeScreen();
  }

  else if (screen === "boxOpening") {
    boxOpeningScreen();
  }

  else if (screen === "shapeSort") {
    shapeSortScreen();
  }

  else if (screen === "building") {
    buildingScreen();
  }

  else if (screen === "towerDefense") {
    towerDefenseScreen();
  }

  drawPopup();
}

function updateGameHandControls() {

  if (
    playerInputMode !== "hand" ||
    handLandmarks.length === 0
  ) {
    return;
  }


  // ========================================
  // TOWER DEFENSE
  // ========================================

  if (screen === "towerDefense") {

    updatePinchDetection();

    updateIceAgeGesture();
  }


  // ========================================
  // SHAPE SORT
  // ========================================

  else if (screen === "shapeSort") {

    updateShapeSortHandControls();
  }


  // ========================================
  // BUILDING BLOCKS
  // ========================================

  else if (screen === "building") {

    updateBuildingHandControls();
  }
}

function updateBuildingHandControls() {

  // ========================================
  // REQUIRE HAND
  // ========================================

  if (
    handLandmarks.length === 0 ||
    buildingCompleted
  ) {

    buildingHandPinching = false;
    buildingHandGrabbed = false;

    return;
  }


  let thumbTip =
    handLandmarks[4];

  let indexTip =
    handLandmarks[8];


  let pinchDistance =
    getHandLandmarkDistance(
      thumbTip,
      indexTip
    );


  let currentlyPinching =
    pinchDistance < pinchThreshold;


  // ========================================
  // PINCH JUST STARTED
  // ========================================

  if (
    currentlyPinching &&
    !buildingHandPinching
  ) {

    buildingHandPinching = true;

    buildingPinchReleaseStart = 0;

    tryBuildingHandGrab();
  }


  // ========================================
  // DRAG WHILE PINCHED
  // ========================================

  if (
    buildingHandPinching &&
    buildingHandGrabbed &&
    buildingDragging !== null
  ) {

    buildingDragging.x =
      playerPointerX;

    buildingDragging.y =
      playerPointerY;
  }


  // ========================================
  // PINCH RELEASED
  // ========================================

  // ========================================
  // POSSIBLE PINCH RELEASE
  // ========================================

  if (
    buildingHandPinching &&
    pinchDistance > pinchReleaseThreshold
  ) {

    // First frame that looks released
    if (buildingPinchReleaseStart === 0) {

      buildingPinchReleaseStart =
        millis();
    }


    // Only release if fingers have stayed
    // separated long enough
    if (
      millis() - buildingPinchReleaseStart >=
      buildingPinchReleaseDelay
    ) {

      buildingHandPinching = false;

      buildingPinchReleaseStart = 0;


      if (
        buildingHandGrabbed &&
        buildingDragging !== null
      ) {

        releaseBuildingHandDrag();
      }


      buildingHandGrabbed = false;
    }
  }


  // ========================================
  // STILL PINCHED
  // Cancel possible release
  // ========================================

  else {

    buildingPinchReleaseStart = 0;
  }
}

function releaseBuildingHandDrag() {

  releaseBuildingDraggedItem();
}

function releaseBuildingDraggedItem() {

  if (buildingDragging === null) {
    return;
  }


  let item =
    buildingDragging;


  buildingDragging = null;


  // ========================================
  // MUST BE CORRECT ITEM
  // ========================================

  if (
    item.type !==
    buildingInstruction.moving.type
  ) {

    buildingMessage =
      "TRY AGAIN!";

    buildingMessageStart =
      millis();

    return;
  }


  // ========================================
  // GET TARGET
  // ========================================

  let targetItem =
    getBuildingTarget();


  if (targetItem === null) {

    buildingMessage =
      "TRY AGAIN!";

    buildingMessageStart =
      millis();

    return;
  }


  // ========================================
  // CALCULATE CORRECT LOCATION
  // ========================================

  let correctX =
    targetItem.x;

  let correctY =
    targetItem.y;


  if (
    buildingInstruction.direction ===
    "above"
  ) {

    correctY =
      targetItem.y - 60;
  }


  else if (
    buildingInstruction.direction ===
    "below"
  ) {

    correctY =
      targetItem.y + 60;
  }


  else if (
    buildingInstruction.direction ===
    "left"
  ) {

    correctX =
      targetItem.x - 60;
  }


  else if (
    buildingInstruction.direction ===
    "right"
  ) {

    correctX =
      targetItem.x + 60;
  }


  // ========================================
  // CHECK DROP DISTANCE
  // ========================================

  let dropDistance =
    dist(
      item.x,
      item.y,
      correctX,
      correctY
    );


  if (dropDistance > 90) {

    buildingMessage =
      "TRY AGAIN!";

    buildingMessageStart =
      millis();

    return;
  }


  // ========================================
  // CORRECT
  // ========================================

  item.id =
    buildingNextId++;

  item.x =
    correctX;

  item.y =
    correctY;

  item.placed =
    true;


  buildingItems.push(
    item
  );


  buildingScore++;


  buildingCorrectPopup =
    true;

  buildingCorrectPopupStart =
    millis();


  // ========================================
  // FINISHED?
  // ========================================

  if (
    buildingScore >=
    buildingGoal
  ) {

    buildingCompleted =
      true;


    if (!buildingRewardGiven) {

      gems +=
        GAME_COMPLETION_REWARD;

      buildingRewardGiven =
        true;
    }
  }


  // ========================================
  // NEXT INSTRUCTION
  // ========================================

  else {

    newBuildingInstruction();
  }
}

function drawBuildingHandPointer() {

  if (
    playerInputMode !== "hand" ||
    handLandmarks.length === 0
  ) {
    return;
  }


  push();

  rectMode(CENTER);


  // ========================================
  // NOT PINCHING
  // ========================================

  if (!buildingHandPinching) {

    noFill();

    stroke("#3BA9FF");
    strokeWeight(4);

    rect(
      playerPointerX,
      playerPointerY,
      32,
      32
    );


    // Center
    noStroke();

    fill("#3BA9FF");

    rect(
      playerPointerX,
      playerPointerY,
      6,
      6
    );
  }


  // ========================================
  // PINCHING / GRABBING
  // ========================================

  else {

    fill("#3BA9FF");

    stroke("white");
    strokeWeight(4);

    rect(
      playerPointerX,
      playerPointerY,
      24,
      24
    );
  }


  pop();
}

function tryBuildingHandGrab() {

  if (buildingDragging !== null) {
    return;
  }


  let supplies = [

    {
      name: "SNOWBALL",
      type: "snowball",
      x: 200,
      y: 600
    },

    {
      name: "ICE CUBE",
      type: "iceCube",
      x: 400,
      y: 600
    },

    {
      name: "ICE BRICK",
      type: "iceBrick",
      x: 600,
      y: 600
    },

    {
      name: "SNOW BLOCK",
      type: "snowBlock",
      x: 800,
      y: 600
    }

  ];


  // ========================================
  // FIND SUPPLY UNDER HAND
  // ========================================

  let closestSupply = null;

  let closestDistance =
    Infinity;


  for (let supply of supplies) {

    let d =
      dist(
        playerPointerX,
        playerPointerY,
        supply.x,
        supply.y
      );


    if (
      d < 65 &&
      d < closestDistance
    ) {

      closestDistance = d;

      closestSupply = supply;
    }
  }


  // Nothing under hand
  if (closestSupply === null) {
    return;
  }


  // ========================================
  // CREATE DRAGGED COPY
  // ========================================

  buildingDragging = {

    name:
      closestSupply.name,

    type:
      closestSupply.type,

    x:
      playerPointerX,

    y:
      playerPointerY,

    placed: false
  };


  buildingHandGrabbed = true;
}

function updatePlayerInput() {

  // ========================================
  // MOUSE INPUT
  // ========================================

  if (playerInputMode === "mouse") {

    playerPointerX = mouseX;
    playerPointerY = mouseY;
  }


  // ========================================
  // HAND TRACKING
  // ========================================

  else if (playerInputMode === "hand") {

    if (handLandmarks.length === 0) {
      return;
    }


    let controlPoint;


    // ========================================
    // TOWER DEFENSE
    // Thumb controls targeting
    // ========================================

    if (screen === "towerDefense") {

      controlPoint = handLandmarks[4];
    }


    // ========================================
    // SHAPE SORT
    // Palm controls dragging
    // ========================================

    else if (screen === "shapeSort") {

      controlPoint =
        getHandPalmCenter();
    }


    // ========================================
    // BUILDING
    // Pinch midpoint will control dragging
    // ========================================

    else if (screen === "building") {

      controlPoint =
        getHandPinchCenter();
    }


    // ========================================
    // OTHER SCREENS
    // Index finger is a reasonable default
    // ========================================

    else {

      controlPoint =
        handLandmarks[8];
    }


    if (!controlPoint) {
      return;
    }


    playerPointerX =
      (1 - controlPoint.x) * width;

    playerPointerY =
      controlPoint.y * height;


    playerPointerX =
      constrain(
        playerPointerX,
        0,
        width
      );

    playerPointerY =
      constrain(
        playerPointerY,
        0,
        height
      );
  }
}

function isHandClosed() {

  if (handLandmarks.length === 0) {
    return false;
  }


  // Fingertips
  let fingertips = [
    handLandmarks[8],
    handLandmarks[12],
    handLandmarks[16],
    handLandmarks[20]
  ];


  // Finger bases
  let fingerBases = [
    handLandmarks[5],
    handLandmarks[9],
    handLandmarks[13],
    handLandmarks[17]
  ];


  let wrist =
    handLandmarks[0];


  let curledFingers = 0;


  for (
    let i = 0;
    i < fingertips.length;
    i++
  ) {

    let tipDistance =
      getHandLandmarkDistance(
        fingertips[i],
        wrist
      );


    let baseDistance =
      getHandLandmarkDistance(
        fingerBases[i],
        wrist
      );


    // Curled fingertip tends to be closer
    // to the wrist than when extended
    if (
      tipDistance <
      baseDistance * 1.35
    ) {

      curledFingers++;
    }
  }


  // Require at least 3 of 4 fingers curled
  return curledFingers >= 3;
}

function updateShapeSortHandControls() {

  if (
    shapeSortCompleted ||
    handLandmarks.length === 0
  ) {

    shapeSortHandClosed = false;
    shapeSortHandGrabbed = false;

    return;
  }


  let handClosed =
    isHandClosed();


  // ========================================
  // HAND JUST CLOSED
  // Try to grab a shape
  // ========================================

  if (
    handClosed &&
    !shapeSortHandClosed
  ) {

    shapeSortHandClosed = true;


    // Search backwards so visually
    // topmost shapes get priority
    for (
      let i = shapeSortShapes.length - 1;
      i >= 0;
      i--
    ) {

      let shape =
        shapeSortShapes[i];


      if (
        !shape.sorted &&
        shapeSortShapeContains(
          shape,
          playerPointerX,
          playerPointerY
        )
      ) {

        shapeSortDragging = shape;

        shape.dragStartX =
          shape.x;

        shape.dragStartY =
          shape.y;

        shapeSortHandGrabbed = true;

        shapeSortClickSFX();

        break;
      }
    }
  }


  // ========================================
  // KEEP DRAGGING WHILE HAND CLOSED
  // ========================================

  if (
    handClosed &&
    shapeSortDragging !== null &&
    shapeSortHandGrabbed
  ) {

    let shapeRadius = 28;


    shapeSortDragging.x =
      constrain(
        playerPointerX,
        shapeRadius,
        width - shapeRadius
      );


    shapeSortDragging.y =
      constrain(
        playerPointerY,
        110 + shapeRadius,
        height - shapeRadius
      );
  }


  // ========================================
  // HAND JUST OPENED
  // Release shape
  // ========================================

  if (
    !handClosed &&
    shapeSortHandClosed
  ) {

    shapeSortHandClosed = false;


    if (
      shapeSortDragging !== null &&
      shapeSortHandGrabbed
    ) {

      releaseShapeSortHandDrag();
    }


    shapeSortHandGrabbed = false;
  }
}

function releaseShapeSortHandDrag() {

  if (shapeSortDragging === null) {
    return;
  }


  let shape =
    shapeSortDragging;


  shapeSortDragging = null;


  let droppedBox =
    getShapeSortBoxAt(
      shape.x,
      shape.y
    );


  // ========================================
  // MISSED ALL BOXES
  // ========================================

  if (droppedBox === null) {

    shape.x =
      shape.dragStartX;

    shape.y =
      shape.dragStartY;

    return;
  }


  // ========================================
  // CORRECT BOX
  // ========================================

  if (
    droppedBox.colorType ===
    shape.colorType
  ) {

    shape.sorted = true;

    arrangeShapeSortShape(
      shape,
      droppedBox
    );

    createShapeSortConfetti(
      droppedBox
    );

    checkShapeSortCompletion();
  }


  // ========================================
  // WRONG BOX
  // ========================================

  else {

    shape.x =
      shape.dragStartX;

    shape.y =
      shape.dragStartY;

    shapeSortWarningBox =
      droppedBox;

    shapeSortWarningStart =
      millis();
  }
}

function drawShapeSortHandPointer() {

  if (
    playerInputMode !== "hand" ||
    handLandmarks.length === 0
  ) {
    return;
  }


  push();

  rectMode(CENTER);


  // ========================================
  // OPEN HAND
  // ========================================

  if (!shapeSortHandClosed) {

    noFill();

    stroke("#3BA9FF");
    strokeWeight(4);

    rect(
      playerPointerX,
      playerPointerY,
      50,
      50
    );


    fill("#3BA9FF");
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(12);

    text(
      "GRAB",
      playerPointerX,
      playerPointerY
    );
  }


  // ========================================
  // CLOSED HAND
  // ========================================

  else {

    fill("#3BA9FF");

    stroke("white");
    strokeWeight(4);

    rect(
      playerPointerX,
      playerPointerY,
      38,
      38
    );
  }


  pop();
}

function getHandPalmCenter() {

  if (handLandmarks.length === 0) {
    return null;
  }


  // Wrist + base of four fingers
  let palmPoints = [
    handLandmarks[0],
    handLandmarks[5],
    handLandmarks[9],
    handLandmarks[13],
    handLandmarks[17]
  ];


  let x = 0;
  let y = 0;


  for (let point of palmPoints) {

    x += point.x;
    y += point.y;
  }


  return {
    x: x / palmPoints.length,
    y: y / palmPoints.length
  };
}

function getHandPinchCenter() {

  if (handLandmarks.length === 0) {
    return null;
  }


  let thumbTip =
    handLandmarks[4];

  let indexTip =
    handLandmarks[8];


  return {

    x:
      (thumbTip.x + indexTip.x) / 2,

    y:
      (thumbTip.y + indexTip.y) / 2
  };
}

// ============================================================
// TITLE SCREEN
// ============================================================

function titleScreen() {

  if (mainScreenBackground) {
    imageMode(CORNER);
    image(mainScreenBackground, 0, 0, width, height);
  } else {
    background("#BCE9FF");
  }
  if (mainScreenBackground) {
    imageMode(CORNER);
    image(mainScreenBackground, 0, 0, width, height);
  } else {
    background("#BCE9FF");
  }

  fill("white");
  stroke("#4A90C2");
  strokeWeight(5);

  textAlign(CENTER, CENTER);
  textSize(65);

  text("FROSTY FINGERS", width / 2, 110);

  noStroke();

  drawButton("GAMES", 350, 230, 300, 70);
  drawButton("SHOP/LOCKER", 350, 320, 300, 70);
  drawButton("SETTINGS", 350, 410, 300, 70);
  drawButton("QUIT", 350, 500, 300, 70);
}


// ============================================================
// GAMES HUB
// ============================================================

function gamesScreen() {

  // Draw background
  if (gamesBackground) {
    push();
    imageMode(CORNER);
    image(gamesBackground, 0, 0, width, height);
    pop();
  } else {
    background("#BCE9FF");
  }

  // GAME BUTTONS
  // Moved lower on the screen

  drawButton(
    "SHAPE SORT",
    95,
    130,
    220,
    55
  );

  drawButton(
    "BUILDING BLOCKS",
    395,
    130,
    220,
    55
  );

  drawButton(
    "PROTECT THE YETI",
    700,
    130,
    220,
    55
  );

  drawBackButton();
}


// ============================================================
// SHOP
// ============================================================

function shopScreen() {

  // Draw Shape Sort background
  if (shopBackground) {
    push();
    imageMode(CORNER);
    image(shopBackground, 0, 0, width, height);

    imageMode(CENTER);
    const goatVerticalOffset =
      Math.floor(millis() / 500) % 2 === 0 ? 0 : -20;
    image(
      theGOAT,
      500.01226711273193,
      386.01226711273193 + goatVerticalOffset,
      theGOAT.width * 7,
      theGOAT.height * 7
    );

    imageMode(CORNER);
    image(shopStand, 0, 0, width, height);

    imageMode(CENTER);
    image(
      normalBoxImage,
      507.01226711273193,
      369.01226711273193,
      normalBoxImage.width * 7,
      normalBoxImage.height * 7
    );
    image(
      epicBoxImage,
      498.01226711273193,
      369.01226711273193,
      epicBoxImage.width * 7,
      epicBoxImage.height * 7
    );
    image(
      legendaryBoxImage,
      487.0122671127319,
      369.01226711273193,
      legendaryBoxImage.width * 7,
      legendaryBoxImage.height * 7
    );
    pop();
  } else {
    background("#BCE9FF");
  }

  drawButton("NORMAL BOX\n50 GEMS", 175, 550, 200, 55);
  drawButton("EPIC BOX\n200 GEMS", 388, 550, 200, 55);
  drawButton("LEGENDARY BOX\n500 GEMS", 609, 550, 200, 55);
  drawButton("HOME", 30, 30, 130, 55);
  drawButton("INVENTORY", 780, 620, 180, 55);



  // -------------------------
  // GEM COUNTER
  // -------------------------

  fill("black");

  textAlign(RIGHT, CENTER);

  textSize(25);



  // text(
  //   "GEMS: " + gems,
  //   950,
  //   60
  // );


  // // -------------------------
  // // ICEBOXES
  // // -------------------------

  // drawButton(
  //   "NORMAL ICEBOX - 50 GEMS",
  //   300,
  //   170,
  //   400,
  //   70
  // );


  // drawButton(
  //   "EPIC ICEBOX - 200 GEMS",
  //   300,
  //   270,
  //   400,
  //   70
  // );


  // drawButton(
  //   "LEGENDARY ICEBOX - 500 GEMS",
  //   300,
  //   370,
  //   400,
  //   70
  // );


  // // -------------------------
  // // WATCH AD
  // // -------------------------

  drawButton(
    "WATCH AD\n+5 GEMS",
    30,
    620,
    210,
    55
  );


  // // -------------------------
  // // CUSTOMIZE YETI
  // // -------------------------

  /*  drawButton(
      "CUSTOMIZE YETI",
      750,
      600,
      210,
      60
    );*/
  drawGemCounter();

  drawBackButton();
}

function drawGemCounter() {

  push();

  fill("#17324D");
  noStroke();

  rect(
    790,
    30,
    170,
    55
  );

  fill("white");
  textAlign(CENTER, CENTER);
  textSize(22);

  text(
    "GEMS: " + gems,
    875,
    57
  );

  pop();
}

// ============================================================
// ICEBOX OPENING SCREEN
// ============================================================

function boxOpeningScreen() {

  background("#BCE9FF");

  drawTitle("OPEN YOUR ICEBOX!");


  // -------------------------
  // ICEBOX DISPLAY AREA
  // -------------------------

  fill("white");

  stroke("#4A90C2");

  strokeWeight(5);

  rect(
    300,
    170,
    400,
    300,
    25
  );

  noStroke();


  // -------------------------
  // COSMETIC CURRENTLY SHOWING
  // -------------------------

  if (displayedCosmetic != null) {

    fill("black");

    textAlign(CENTER, CENTER);


    textSize(20);

    text(
      "COSMETIC",
      width / 2,
      230
    );


    textSize(35);

    text(
      displayedCosmetic.name,
      width / 2,
      320
    );


    textSize(22);

    text(
      displayedCosmetic.rarity.toUpperCase(),
      width / 2,
      380
    );
  }


  // -------------------------
  // RUN ANIMATION
  // -------------------------

  if (boxOpening) {
    updateBoxAnimation();
  }


  // -------------------------
  // FINAL REWARD
  // -------------------------

  if (boxFinished) {

    fill("black");

    textAlign(CENTER, CENTER);


    textSize(25);

    text(
      "YOU GOT:",
      width / 2,
      510
    );


    textSize(40);

    text(
      boxReward.name,
      width / 2,
      555
    );


    drawButton(
      "CONTINUE",
      400,
      620,
      200,
      55
    );
  }
}


// ============================================================
// CUSTOMIZE YETI SCREEN
// ============================================================

function customizeScreen() {

  background("#BCE9FF");

  drawTitle("CUSTOMIZE YETI");


  // ========================================
  // YETI PREVIEW
  // ========================================

  fill("white");
  stroke("#4A90C2");
  strokeWeight(4);

  rect(
    50,
    140,
    400,
    430,
    20
  );

  noStroke();


  // Draw Yeti
  drawYeti(250, 350);


  // ========================================
  // CATEGORY BUTTONS
  // ========================================

  drawButton(
    "HATS",
    500,
    140,
    100,
    50
  );

  drawButton(
    "FACE",
    610,
    140,
    100,
    50
  );

  drawButton(
    "NECK",
    720,
    140,
    100,
    50
  );

  drawButton(
    "BODY",
    830,
    140,
    100,
    50
  );


  // ========================================
  // CATEGORY TITLE
  // ========================================

  fill("black");
  textAlign(LEFT, CENTER);
  textSize(25);

  text(
    selectedCategory.toUpperCase(),
    500,
    230
  );


  // ========================================
  // NONE / UNEQUIP BUTTON
  // ========================================

  drawButton(
    "NONE",
    500,
    270,
    180,
    50
  );


  // ========================================
  // OWNED COSMETICS
  // ========================================

  let categoryCosmetics =
    getOwnedCosmeticsByType(selectedCategory);


  for (let i = 0; i < categoryCosmetics.length; i++) {

    let cosmetic = categoryCosmetics[i];

    let x = 500;
    let y = 340 + i * 70;


    // Show equipped cosmetic differently
    if (
      equippedCosmetics[selectedCategory]
      === cosmetic.name
    ) {

      fill("#DFF5FF");

      stroke("#4A90C2");

      strokeWeight(5);

      rect(
        x,
        y,
        350,
        55,
        15
      );

      noStroke();

      fill("black");

      textAlign(CENTER, CENTER);

      textSize(18);

      text(
        cosmetic.name + " - EQUIPPED",
        x + 175,
        y + 27
      );
    }

    else {

      drawButton(
        cosmetic.name,
        x,
        y,
        350,
        55
      );
    }
  }


  // No cosmetics message
  if (categoryCosmetics.length === 0) {

    fill("black");

    textAlign(LEFT, CENTER);

    textSize(18);

    text(
      "You don't own any " +
      selectedCategory +
      " cosmetics yet!",
      500,
      360
    );
  }


  drawBackButton();
}

function getOwnedCosmeticsByType(type) {

  let categoryCosmetics = [];


  for (let cosmetic of cosmetics) {

    if (
      cosmetic.type === type &&
      ownedCosmetics.includes(cosmetic.name)
    ) {

      categoryCosmetics.push(cosmetic);
    }
  }


  return categoryCosmetics;
}

// ============================================================
// COSMETIC HELPERS
// ============================================================

function getCosmeticByName(name) {

  for (let cosmetic of cosmetics) {

    if (cosmetic.name === name) {
      return cosmetic;
    }
  }

  return null;
}


function drawEquippedCosmetic(name, x, y, spriteScale = 8) {

  if (name === "none") {
    return;
  }

  let cosmetic = getCosmeticByName(name);

  if (
    cosmetic === null ||
    cosmetic.sprite === null
  ) {
    return;
  }

  let frameWidth = cosmetic.frameWidth;
  let frameHeight = cosmetic.frameHeight;
  let sx = 0;
  let sy = currentYetiFrame * frameHeight;
  let renderWidth = frameWidth * spriteScale;
  let renderHeight = frameHeight * spriteScale;
  let drawX = x + (cosmetic.offsetX / 8) * spriteScale;
  let drawY = y + (cosmetic.offsetY / 8) * spriteScale;

  imageMode(CENTER);
  image(
    cosmetic.sprite,
    drawX,
    drawY,
    renderWidth,
    renderHeight,
    sx,
    sy,
    frameWidth,
    frameHeight
  );
}

// ============================================================
// DRAW YETI
// ============================================================

function drawYeti(x, y, spriteScale = 8) {

  // Size of ONE animation frame
  let spriteWidth = 32;
  let spriteHeight = 32;

  let renderWidth = spriteWidth * spriteScale;
  let renderHeight = spriteHeight * spriteScale;


  // ========================================
  // ANIMATION
  // ========================================

  // Switch frames every 15 game frames
  if (frameCount % 45 === 0) {

    currentYetiFrame++;

    // Your spritesheet has 2 frames
    if (currentYetiFrame >= 2) {
      currentYetiFrame = 0;
    }
  }


  // ========================================
  // FIND FRAME ON SPRITESHEET
  // ========================================

  // Your spritesheet is vertical:
  //
  // FRAME 1
  // FRAME 2

  let sx = 0;

  let sy =
    currentYetiFrame * spriteHeight;


  // ========================================
  // DRAW YETI
  // ========================================

  imageMode(CENTER);

  image(
    yetiSpriteSheet,

    // Where to draw it
    x,
    y,

    // Size on screen
    renderWidth,
    renderHeight,

    // Where to grab from spritesheet
    sx,
    sy,

    // Size of one frame
    spriteWidth,
    spriteHeight
  );

  // ========================================
  // DRAW EQUIPPED COSMETICS
  // ========================================

  drawEquippedCosmetic(
    equippedCosmetics.body,
    x, y, spriteScale
  );

  drawEquippedCosmetic(
    equippedCosmetics.neck,
    x, y, spriteScale
  );

  drawEquippedCosmetic(
    equippedCosmetics.face,
    x, y, spriteScale
  );

  drawEquippedCosmetic(
    equippedCosmetics.hat,
    x, y, spriteScale
  );

}

// ============================================================
// SETTINGS
// ============================================================

function settingsScreen() {

  if (settingsBackground) {
    imageMode(CORNER);
    image(settingsBackground, 0, 0, width, height);
  } else {
    background("#BCE9FF");
  }

  drawTitle("SETTINGS");


  fill("black");

  textAlign(LEFT, CENTER);

  textSize(25);


  text(
    "Music",
    220,
    200
  );

  text(
    `${Math.round(musicVolume * 100)}%`,
    745,
    200
  );

  text(
    "Sound + FX",
    220,
    280
  );

  text(
    `${Math.round(effectsVolume * 100)}%`,
    745,
    280
  );

  // ========================================
  // WEBCAM / HAND TRACKING
  // ========================================

  text(
    "Webcam",
    220,
    360
  );


  // Camera on/off button
  if (!webcamEnabled) {

    drawButton(
      "ENABLE CAMERA",
      550,
      340,
      240,
      55
    );

  }

  else {

    drawButton(
      "TURN OFF CAMERA",
      550,
      360,
      240,
      55
    );
  }


  // ========================================
  // CAMERA STATUS
  // ========================================

  textAlign(CENTER, CENTER);
  textSize(16);


  if (!webcamEnabled) {

    fill("#555555");

    text(
      "Camera is off",
      width / 2,
      430
    );

  }

  else if (!webcamReady) {

    fill("#555555");

    text(
      "Waiting for camera...",
      width / 2,
      430
    );

  }

  else {

    fill("#2A9D55");

    text(
      "Camera connected",
      width / 2,
      430
    );
  }


  // ========================================
  // CAMERA PREVIEW
  // ========================================

  if (
    webcamEnabled &&
    webcamReady
  ) {

    // Draw mirrored webcam
    push();

    imageMode(CENTER);

    translate(
      width / 2,
      560
    );

    scale(-1, 1);

    image(
      webcam,
      0,
      0,
      240,
      135
    );

    pop();


    // Border around preview
    push();

    noFill();

    stroke("#17324D");
    strokeWeight(4);

    rectMode(CENTER);

    rect(
      width / 2,
      560,
      240,
      135
    );

    pop();
  }

  drawHandLandmarksOnPreview();

  drawBackButton();
}

function updateAudioVolumes() {
  musicVolume = musicSlider.value();
  effectsVolume = effectsSlider.value();

  if (musicTrack) {
    musicTrack.setVolume(musicVolume);
  }

  if (shapeSortClickSound) {
    shapeSortClickSound.setVolume(effectsVolume);
  }

  if (shapeSortYaySound) {
    shapeSortYaySound.setVolume(effectsVolume);
  }
}


function updateSettingsSlidersVisibility() {

  if (!musicSlider || !effectsSlider || !gameCanvas) {
    return;
  }

  let visible = screen === "settings";

  if (visible) {
    musicSlider.show();
    effectsSlider.show();

    positionSliderAtCanvasCoordinate(musicSlider, 400, 230, 300);
    positionSliderAtCanvasCoordinate(effectsSlider, 400, 300, 300);
  } else {
    musicSlider.hide();
    effectsSlider.hide();
  }
}

function positionSliderAtCanvasCoordinate(slider, canvasX, canvasY, canvasWidth) {

  let canvasRect = gameCanvas.elt.getBoundingClientRect();
  let scaleX = canvasRect.width / width;
  let scaleY = canvasRect.height / height;
  let sliderWidth = canvasWidth * scaleX;

  slider.style("width", `${sliderWidth}px`);

  let sliderRect = slider.elt.getBoundingClientRect();
  let pageX = window.scrollX + canvasRect.left + canvasX * scaleX;
  let pageY =
    window.scrollY +
    canvasRect.top +
    canvasY * scaleY -
    sliderRect.height / 2;

  slider.position(pageX, pageY);
}

//debug function: give coordinates when mouse click

function printMouseCoordinates() {
  console.log("Mouse X:", mouseX, "Mouse Y:", mouseY);
}

// ============================================================
// WEBCAM
// ============================================================

function enableWebcam() {

  // Don't create another camera if one already exists
  if (webcamEnabled) {
    return;
  }


  webcam = createCapture(
    VIDEO,

    function () {

      webcamReady = true;

      createPopup(
        "Camera connected!"
      );
    }
  );


  // We don't want p5 to create a second visible
  // HTML video underneath the game
  webcam.hide();


  webcamEnabled = true;
}

function disableWebcam() {

  if (webcam !== null) {

    // Stop actual camera stream
    let tracks =
      webcam.elt.srcObject.getTracks();


    for (let track of tracks) {

      track.stop();
    }


    webcam.remove();

    webcam = null;
  }


  webcamEnabled = false;

  webcamReady = false;

  playerInputMode = "mouse";


  createPopup(
    "Camera turned off"
  );
}

async function initializeHandTracking() {

  // Don't initialize twice
  if (handLandmarker !== null) {
    return;
  }


  try {

    let vision =
      await window.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21/wasm"
      );


    handLandmarker =
      await window.HandLandmarker.createFromOptions(
        vision,
        {

          baseOptions: {

            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",

            delegate: "GPU"
          },


          runningMode: "VIDEO",

          numHands: 1,

          minHandDetectionConfidence: 0.5,

          minHandPresenceConfidence: 0.5,

          minTrackingConfidence: 0.5
        }
      );


    handTrackingReady = true;


    createPopup(
      "Hand tracking ready!"
    );

  }

  catch (error) {

    console.error(
      "MediaPipe failed:",
      error
    );


    createPopup(
      "Hand tracking failed"
    );
  }
}

window.addEventListener(
  "mediapipe-ready",

  function () {

    initializeHandTracking();

  }
);

if (
  window.HandLandmarker &&
  window.FilesetResolver
) {

  initializeHandTracking();
}


function updateHandTracking() {

  if (
    !webcamEnabled ||
    !webcamReady ||
    !handTrackingReady ||
    handLandmarker === null
  ) {

    handLandmarks = [];

    return;
  }


  let video =
    webcam.elt;


  // Don't process the exact same video frame twice
  if (
    video.currentTime ===
    lastVideoTime
  ) {

    return;
  }


  lastVideoTime =
    video.currentTime;


  let results =
    handLandmarker.detectForVideo(
      video,
      performance.now()
    );


  if (
    results.landmarks &&
    results.landmarks.length > 0
  ) {

    handLandmarks =
      results.landmarks[0];

    playerInputMode = "hand";
  }

  else {

    handLandmarks = [];

    playerInputMode = "mouse";
  }

}

function drawHandLandmarksOnPreview() {

  if (
    !webcamEnabled ||
    !webcamReady ||
    handLandmarks.length === 0
  ) {

    return;
  }


  // Same dimensions as your webcam preview
  let previewWidth = 240;
  let previewHeight = 135;

  let centerX = width / 2;
  let centerY = 560;


  push();


  // ========================================
  // LANDMARK DOTS
  // ========================================

  noStroke();

  fill("#3BA9FF");


  for (let landmark of handLandmarks) {

    // MediaPipe gives normalized coordinates:
    // x = 0 to 1
    // y = 0 to 1

    // Mirror X because your webcam preview is mirrored
    let x =
      centerX +
      (0.5 - landmark.x) *
      previewWidth;


    let y =
      centerY +
      (landmark.y - 0.5) *
      previewHeight;


    circle(
      x,
      y,
      7
    );
  }


  pop();
}

function getHandLandmarkDistance(
  landmarkA,
  landmarkB
) {

  let dx =
    landmarkA.x - landmarkB.x;

  let dy =
    landmarkA.y - landmarkB.y;


  return sqrt(
    dx * dx +
    dy * dy
  );
}

function updatePinchDetection() {

  // ========================================
  // MAKE SURE HAND EXISTS
  // ========================================

  if (
    playerInputMode !== "hand" ||
    handLandmarks.length === 0
  ) {

    indexPinching = false;
    middlePinching = false;
    ringPinching = false;
    pinkyPinching = false;

    return;
  }


  // ========================================
  // FINGERTIP LANDMARKS
  // ========================================

  let thumbTip =
    handLandmarks[4];

  let indexTip =
    handLandmarks[8];

  let middleTip =
    handLandmarks[12];

  let ringTip =
    handLandmarks[16];

  let pinkyTip =
    handLandmarks[20];


  // ========================================
  // DISTANCES FROM THUMB
  // ========================================

  let indexDistance =
    getHandLandmarkDistance(
      thumbTip,
      indexTip
    );

  let middleDistance =
    getHandLandmarkDistance(
      thumbTip,
      middleTip
    );

  let ringDistance =
    getHandLandmarkDistance(
      thumbTip,
      ringTip
    );

  let pinkyDistance =
    getHandLandmarkDistance(
      thumbTip,
      pinkyTip
    );


  // ========================================
  // WHICH FINGERS ARE CURRENTLY PINCHING?
  // ========================================

  let indexNow =
    indexDistance < pinchThreshold;

  let middleNow =
    middleDistance < pinchThreshold;

  let ringNow =
    ringDistance < pinchThreshold;

  let pinkyNow =
    pinkyDistance < pinchThreshold;


  // ========================================
  // INDEX PINCH
  // ========================================

  if (
    indexNow &&
    !indexPinching
  ) {

    indexPinching = true;

    if (canUseHandAttack()) {

      useIndexAttack();
    }
  }

  else if (
    indexDistance >
    pinchReleaseThreshold
  ) {

    indexPinching = false;
  }


  // ========================================
  // MIDDLE PINCH
  // ========================================

  if (
    middleNow &&
    !middlePinching
  ) {

    middlePinching = true;

    if (canUseHandAttack()) {

      useMiddleAttack();
    }
  }

  else if (
    middleDistance >
    pinchReleaseThreshold
  ) {

    middlePinching = false;
  }


  // ========================================
  // RING PINCH
  // ========================================

  if (
    ringNow &&
    !ringPinching
  ) {

    ringPinching = true;

    if (canUseHandAttack()) {

      useRingAttack();
    }
  }

  else if (
    ringDistance >
    pinchReleaseThreshold
  ) {

    ringPinching = false;
  }


  // ========================================
  // PINKY PINCH
  // ========================================

  if (
    pinkyNow &&
    !pinkyPinching
  ) {

    pinkyPinching = true;

    if (canUseHandAttack()) {

      usePinkyAttack();
    }
  }

  else if (
    pinkyDistance >
    pinchReleaseThreshold
  ) {

    pinkyPinching = false;
  }
}

function canUseHandAttack() {

  return (
    screen === "towerDefense" &&
    !tdPaused &&
    !tdGameOver &&
    !tdVictory
  );
}

function updateIceAgeGesture() {

  // ========================================
  // REQUIRE HAND
  // ========================================

  if (
    playerInputMode !== "hand" ||
    handLandmarks.length === 0
  ) {

    iceAgeGestureActive = false;

    return;
  }


  // Only care about this gesture
  // during Tower Defense
  if (
    screen !== "towerDefense" ||
    tdPaused ||
    tdGameOver ||
    tdVictory
  ) {

    iceAgeGestureActive = false;

    return;
  }


  let thumbTip =
    handLandmarks[4];

  let indexTip =
    handLandmarks[8];

  let middleTip =
    handLandmarks[12];

  let ringTip =
    handLandmarks[16];

  let pinkyTip =
    handLandmarks[20];


  // ========================================
  // DISTANCES FROM THUMB
  // ========================================

  let indexDistance =
    getHandLandmarkDistance(
      thumbTip,
      indexTip
    );

  let middleDistance =
    getHandLandmarkDistance(
      thumbTip,
      middleTip
    );

  let ringDistance =
    getHandLandmarkDistance(
      thumbTip,
      ringTip
    );

  let pinkyDistance =
    getHandLandmarkDistance(
      thumbTip,
      pinkyTip
    );


  // ========================================
  // OPEN HAND
  // ========================================

  let openThreshold = 0.15;


  let handIsOpen =
    indexDistance > openThreshold &&
    middleDistance > openThreshold &&
    ringDistance > openThreshold &&
    pinkyDistance > openThreshold;


  // ========================================
  // START HOLD
  // ========================================

  if (
    handIsOpen &&
    !iceAgeGestureActive
  ) {

    iceAgeGestureActive = true;

    iceAgeGestureStart =
      millis();
  }


  // ========================================
  // KEEP HOLDING
  // ========================================

  else if (
    handIsOpen &&
    iceAgeGestureActive
  ) {

    if (
      millis() - iceAgeGestureStart
      >= iceAgeHoldTime
    ) {

      // Only activate if charged
      if (
        handIsOpen &&
        iceAgeGestureActive &&
        !iceAgeGestureUsed
      ) {

        if (
          millis() - iceAgeGestureStart
          >= iceAgeHoldTime
        ) {

          if (
            tdIceAgeCharge >=
            tdIceAgeKillsNeeded
          ) {

            useIceAge();

            iceAgeGestureUsed = true;
          }
        }
      }


      // Prevent repeatedly firing
      // while hand stays open
      iceAgeGestureUsed = true;
    }
  }


  // ========================================
  // HAND CLOSED AGAIN
  // ========================================

  else {

    iceAgeGestureActive = false;

    iceAgeGestureUsed = false;
  }
}

// ============================================================
// SHAPE SORT GAME
// ============================================================

function shapeSortScreen() {

  // Draw Shape Sort background
  if (shapeSortBackground) {
    push();
    imageMode(CORNER);
    image(shapeSortBackground, 0, 0, width, height);
    pop();
  } else {
    background("#BCE9FF");
  }

  drawYeti(254, 329, 4);
  drawShapeSortBoxes();
  drawShapeSortShapes();

  drawShapeSortHandPointer();

  drawShapeSortWarning();
  drawShapeSortConfetti();

  if (shapeSortCompleted) {
    drawShapeSortCompletion();
  } else {
    drawBackButton();
  }
}

function resetShapeSortGame() {

  shapeSortShapes = [];
  shapeSortDragging = null;
  shapeSortWarningBox = null;
  shapeSortWarningStart = 0;
  shapeSortConfetti = [];
  shapeSortCompleted = false;
  shapeSortRewardGiven = false;

  shapeSortHandClosed = false;

  shapeSortHandGrabbed = false;

  let shapeTypes = [
    { type: "cone", colorType: "red", color: "#E63946" },
    { type: "snowball", colorType: "blue", color: "#1982C4" },
    { type: "tree", colorType: "green", color: "#2A9D55" }
  ];

  // Start at the first position
  let positionIndex = 0;

  for (let shapeType of shapeTypes) {

    for (let i = 0; i < 5; i++) {

      // Get the next predetermined position
      let position = shapeSortSpawnPositions[positionIndex];

      shapeSortShapes.push({
        type: shapeType.type,
        colorType: shapeType.colorType,
        color: shapeType.color,

        x: position.x,
        y: position.y,

        homeX: position.x,
        homeY: position.y,

        dragStartX: position.x,
        dragStartY: position.y,

        sorted: false
      });

      // Move to the next position
      positionIndex++;
    }
  }

  shapeSortInitialized = true;
}


function drawShapeSortBoxes() {
  push();
  imageMode(CENTER);
  // Red box
  image(
    redbox,
    243,
    560,
    300,
    200
  );

  // Blue box
  image(
    bluebox,
    519,
    560,
    300,
    200
  );

  // Green box
  image(
    greenbox,
    795,
    560,
    300,
    200
  );

  pop();
}

function drawShapeSortShapes() {

  for (let shape of shapeSortShapes) {
    drawShapeSortShape(shape);
  }
}

function drawShapeSortShape(shape) {

  push();
  translate(shape.x, shape.y);
  noStroke();
  imageMode(CENTER);

  if (shape.type === "cone") {
    image(redConeImage, 0, 0, 68, 68);
  } else if (shape.type === "snowball") {
    image(blueSnowballImage, 0, 0, 56, 56);
  } else if (shape.type === "tree") {
    image(greenTreeImage, 0, 0, 56, 56);
  }

  if (!shape.sorted) {
    noFill();
    stroke(255, map(sin(millis() / 180), -1, 1, 30, 220));
    strokeWeight(1);
    ellipse(0, 0, shape.type === "cone" ? 76 : 64, shape.type === "cone" ? 76 : 64);
  }

  if (shapeSortDragging === shape) {
    noFill();
    stroke("white");
    strokeWeight(4);
    ellipse(0, 0, 66, 66);
  }

  pop();
}

function shapeSortClickSFX() {
  if (shapeSortClickSound) {
    shapeSortClickSound.setVolume(effectsVolume);
    shapeSortClickSound.play();
  }

}

function shapeSortYaySFX() {
  if (shapeSortYaySound) {
    shapeSortYaySound.setVolume(effectsVolume);
    shapeSortYaySound.play();
  }
}

function shapeSortMousePressed() {
  printMouseCoordinates();

  if (shapeSortCompleted) {

    // ========================================
    // PLAY AGAIN
    // ========================================

    if (
      insideButton(
        350,
        430,
        300,
        55
      )
    ) {

      resetShapeSortGame();

      return;
    }


    // ========================================
    // BACK TO GAMES
    // ========================================

    if (
      insideButton(
        350,
        500,
        300,
        55
      )
    ) {

      screen = "games";

      return;
    }


    return;
  }

  if (insideButton(30, 30, 130, 55)) {
    screen = "games";
    shapeSortDragging = null;
    return;
  }


  for (let i = shapeSortShapes.length - 1; i >= 0; i--) {
    let shape = shapeSortShapes[i];

    if (!shape.sorted && shapeSortShapeContains(shape, mouseX, mouseY)) {
      shapeSortDragging = shape;
      shape.dragStartX = shape.x;
      shape.dragStartY = shape.y;
      shapeSortClickSFX();
      return;
    }
  }
}

function shapeSortMouseDragged() {
  if (shapeSortDragging !== null) {

    let shapeRadius = 28;

    shapeSortDragging.x = constrain(
      mouseX,
      shapeRadius,
      width - shapeRadius
    );

    shapeSortDragging.y = constrain(
      mouseY,
      110 + shapeRadius,
      height - shapeRadius
    );
  }
}

function shapeSortMouseReleased() {

  if (shapeSortDragging === null) {
    return;
  }

  let shape = shapeSortDragging;
  shapeSortDragging = null;

  let droppedBox = getShapeSortBoxAt(shape.x, shape.y);

  if (droppedBox === null) {
    shape.x = shape.dragStartX;
    shape.y = shape.dragStartY;
    return;
  }

  if (droppedBox.colorType === shape.colorType) {
    shape.sorted = true;
    arrangeShapeSortShape(shape, droppedBox);
    createShapeSortConfetti(droppedBox);
    checkShapeSortCompletion();
  } else {
    shape.x = shape.dragStartX;
    shape.y = shape.dragStartY;
    shapeSortWarningBox = droppedBox;
    shapeSortWarningStart = millis();
  }
}

function shapeSortShapeContains(shape, x, y) {

  let hitRadius = shape.type === "cone" ? 36 : 30;

  return (
    x > shape.x - hitRadius &&
    x < shape.x + hitRadius &&
    y > shape.y - hitRadius &&
    y < shape.y + hitRadius
  );
}

function getShapeSortBoxAt(x, y) {

  for (let i = 0; i < shapeSortBoxes.length; i++) {
    let box = shapeSortBoxes[i];

    if (
      x > box.x &&
      x < box.x + box.w &&
      y > box.y &&
      y < box.y + box.h
    ) {
      return {
        index: i,
        x: box.x,
        y: box.y,
        w: box.w,
        h: box.h,
        colorType: ["red", "blue", "green"][i]
      };
    }
  }

  return null;
}

function arrangeShapeSortShape(shape, box) {

  let sortedShapes = shapeSortShapes.filter(function (candidate) {
    return candidate.sorted &&
      candidate.colorType === shape.colorType;
  });

  // Number already sorted determines the slot.
  let index = sortedShapes.length - 1;

  let positions = shape.colorType === "blue"
    ? [
      { x: 51, y: 75 },  // (440, 560)
      { x: 123, y: 73 },  // (512, 558)
      { x: 196, y: 75 },  // (585, 560)
      { x: 91, y: 50 },  // (480, 535)
      { x: 159, y: 50 }   // (548, 535)
    ]
    : shape.colorType === "red"
      ? [
        { x: 78, y: 70 },  // (191, 555)
        { x: 117, y: 70 },  // (230, 555)
        { x: 156, y: 70 },  // (269, 555)
        { x: 97, y: 40 },  // (210, 525)
        { x: 137, y: 40 }   // (250, 525)
      ]
      : shape.colorType === "green"
        ? [
          { x: 80, y: 60 },  // (750, 560)
          { x: 125, y: 60 },  // (795, 560)
          { x: 170, y: 60 },  // (840, 560)S
          { x: 102, y: 45 },  // (772, 545)
          { x: 148, y: 45 }   // (818, 545)
        ]
        : [
          { x: 55, y: 45 },  // 1
          { x: 115, y: 45 },  // 2
          { x: 175, y: 45 },  // 3
          { x: 85, y: 95 },   // 4
          { x: 145, y: 95 }    // 5
        ];

  console.log(
    "SORTING:",
    shape.colorType,
    "index:",
    index,
    "number sorted:",
    sortedShapes.length
  );

  shape.x = box.x + positions[index].x;
  shape.y = box.y + positions[index].y;

  console.log("FINAL:", shape.x, shape.y);
}

function drawShapeSortWarning() {

  if (
    shapeSortWarningBox === null ||
    millis() - shapeSortWarningStart > 1000
  ) {
    return;
  }

  push();

  let warningX =
    shapeSortWarningBox.x +
    shapeSortWarningBox.w / 2;

  let warningY =
    shapeSortWarningBox.y - 45;

  rectMode(CENTER);

  // Small warning box
  fill("#D62828");
  stroke("white");
  strokeWeight(3);

  rect(
    warningX,
    warningY,
    130,  // about half the box width
    40,
    4
  );

  // Warning text
  noStroke();
  fill("white");

  textAlign(CENTER, CENTER);
  textSize(15);

  text(
    "TRY AGAIN!",
    warningX,
    warningY
  );

  pop();
}

function createShapeSortConfetti(box) {

  for (let i = 0; i < 30; i++) {

    shapeSortConfetti.push(

      new Confetti(

        // Start around center of box
        box.x + box.w / 2 + random(-50, 50),

        // Start near top of box
        box.y + 20

      )

    );
  }
}

function drawShapeSortConfetti() {

  for (
    let i = shapeSortConfetti.length - 1;
    i >= 0;
    i--
  ) {

    let confetti = shapeSortConfetti[i];

    // Move the confetti
    confetti.update();

    // Draw the confetti
    confetti.display();


    // Remove once it falls below screen
    if (confetti.isOffScreen()) {

      shapeSortConfetti.splice(i, 1);

    }
  }
}

function checkShapeSortCompletion() {

  if (
    !shapeSortCompleted &&
    shapeSortShapes.every(function (shape) {
      return shape.sorted;
    })
  ) {

    shapeSortCompleted = true;

    // PLAY YAY ONCE
    shapeSortYaySFX();

    if (!shapeSortRewardGiven) {
      gems += GAME_COMPLETION_REWARD;
      shapeSortRewardGiven = true;
    }

    for (let i = 0; i < 150; i++) {
      shapeSortConfetti.push(
        new Confetti(
          random(width),
          random(-100, 100),
          random(1, 4)
        )
      );
    }
  }
}

function drawShapeSortCompletion() {

  // ========================================
  // DARK OVERLAY
  // ========================================

  push();

  fill(23, 50, 77, 150);
  noStroke();

  rect(
    0,
    0,
    width,
    height
  );


  // ========================================
  // COMPLETION BOX
  // ========================================

  fill("white");

  stroke("#4A90C2");
  strokeWeight(5);

  rect(
    230,
    150,
    540,
    370,
    25
  );


  noStroke();

  fill("#17324D");

  textAlign(CENTER, CENTER);


  // ========================================
  // TITLE
  // ========================================

  textSize(55);

  text(
    "YOU DID IT!",
    width / 2,
    230
  );


  // ========================================
  // MESSAGE
  // ========================================

  textSize(24);

  text(
    "You sorted every shape!",
    width / 2,
    300
  );


  // ========================================
  // GEM REWARD
  // ========================================

  textSize(32);

  text(
    "+" +
    GAME_COMPLETION_REWARD +
    " GEMS",

    width / 2,
    355
  );


  pop();


  // ========================================
  // BUTTONS
  // ========================================

  drawButton(
    "PLAY AGAIN",
    350,
    430,
    300,
    55
  );


  drawButton(
    "BACK TO GAMES",
    350,
    500,
    300,
    55
  );
}




// ============================================================
// BUILDING BLOCKS GAME
// ============================================================

function resetBuildingGame() {

  buildingItems = [];
  buildingDragging = null;

  buildingScore = 0;
  buildingCompleted = false;
  buildingRewardGiven = false;

  buildingHandPinching = false;
  buildingPinchReleaseStart = 0;
  buildingHandGrabbed = false;

  buildingMessage = "";

  buildingNextId = 0;

  // Original starting block
  let startingBlock = {
    id: buildingNextId++,
    name: "ICE CUBE",
    type: "iceCube",
    x: 500,
    y: 430,
    placed: true
  };

  buildingItems.push(startingBlock);

  buildingInstruction = {
    moving: {
      name: "SNOWBALL",
      type: "snowball"
    },

    targetId: startingBlock.id,

    direction: "above"
  };
}


function buildingScreen() {

  if (buildingBackground) {

    push();

    imageMode(CORNER);

    image(
      buildingBackground,
      0,
      0,
      width,
      height
    );

    pop();

  } else {

    background("#9EDCF5");
  }


  let instructionTarget = getBuildingTarget();

  // -----------------------------
  // PIXEL TITLE
  // -----------------------------

  fill("#17324D");
  noStroke();

  rect(250, 20, 500, 70);

  fill("white");
  textAlign(CENTER, CENTER);
  textSize(38);

  text(
    "BUILDING BLOCKS",
    width / 2,
    55
  );

  drawYeti(
    940,  // move to right side
    80,  // near the top
    3.5   // keep him bigger
  );

  // -----------------------------
  // INSTRUCTION
  // -----------------------------

  if (
    !buildingCompleted &&
    buildingInstruction !== null &&
    instructionTarget !== null
  ) {

    fill("#17324D");
    rect(
      120,  // extends farther left
      105,
      760,  // wider to keep the same right edge
      60
    );
    fill("white");
    textAlign(CENTER, CENTER);
    textSize(21);

    let directionText = "";

    if (buildingInstruction.direction === "above") {
      directionText = "ON TOP OF";
    }

    else if (buildingInstruction.direction === "below") {
      directionText = "BELOW";
    }

    else if (buildingInstruction.direction === "left") {
      directionText = "TO THE LEFT OF";
    }

    else if (buildingInstruction.direction === "right") {
      directionText = "TO THE RIGHT OF";
    }


    text(
      "PLACE THE " +
      buildingInstruction.moving.name +
      " " +
      directionText +
      " THE " +
      instructionTarget.name,

      565,
      135
    );
  }


  // -----------------------------
  // SCORE
  // -----------------------------

  fill("white");
  textAlign(LEFT, CENTER);
  textSize(18);

  text(
    buildingScore + " / " + buildingGoal,
    165,
    135
  );


  // =============================
  // LARGE BUILDING ZONE
  // =============================

  fill("#EAF9FF");
  stroke("#17324D");
  strokeWeight(6);

  rect(
    70,
    185,
    860,
    320
  );

  // Inner pixel border
  noFill();
  stroke("#65B9DD");
  strokeWeight(4);

  rect(
    82,
    197,
    836,
    296
  );

  noStroke();

  fill("#4A90C2");
  textAlign(LEFT, TOP);
  textSize(16);

  text(
    "BUILDING ZONE",
    95,
    210
  );


  // =============================
  // DRAW PLACED ITEMS
  // =============================

  let targetToHighlight = getBuildingTarget();

  for (let item of buildingItems) {

    if (item.placed) {

      // Draw the block normally
      drawBuildingItem(item);


      // Only highlight the SIDE where the
      // next block needs to be placed
      if (item === targetToHighlight) {

        drawBuildingDirectionHighlight(
          item,
          buildingInstruction.direction
        );
      }
    }
  }



  // =============================
  // ITEM SUPPLY BAR
  // =============================

  fill("#17324D");
  noStroke();

  rect(
    70,
    525,
    860,
    145
  );

  fill("white");
  textAlign(CENTER, CENTER);
  textSize(15);

  text(
    "DRAG AN ITEM INTO THE BUILDING ZONE",
    width / 2,
    545
  );


  // Infinite item choices
  drawBuildingSupplyItem(
    "SNOWBALL",
    "snowball",
    200,
    600
  );

  drawBuildingSupplyItem(
    "ICE CUBE",
    "iceCube",
    400,
    600
  );

  drawBuildingSupplyItem(
    "ICE BRICK",
    "iceBrick",
    600,
    600
  );

  drawBuildingSupplyItem(
    "SNOW BLOCK",
    "snowBlock",
    800,
    600
  );


  // Draw currently dragged object last
  // so it appears above everything else.

  if (buildingDragging !== null) {
    drawBuildingItem(buildingDragging);
  }


  // =============================
  // YETI WRONG-MOVE COMMENT
  // =============================

  if (
    buildingMessage !== "" &&
    millis() - buildingMessageStart < 1000
  ) {

    push();

    // Speech bubble
    fill("white");
    stroke("#D62828");
    strokeWeight(3);

    rect(
      720,
      65,
      150,
      45,
      8
    );

    // Pointer toward Yeti
    triangle(
      870, 75,
      895, 88,
      870, 100
    );


    // Comment
    noStroke();
    fill("#D62828");

    textAlign(CENTER, CENTER);
    textSize(16);

    text(
      "TRY AGAIN!",
      795,
      88
    );

    pop();
  }
  drawBuildingCorrectPopup();

  drawBuildingHandPointer();

  if (buildingCompleted) {

    drawBuildingCompletion();

  } else {

    drawBackButton();
  }
}
function drawBuildingItem(item, showName = false) {

  push();

  imageMode(CENTER);

  noSmooth();


  // =====================================
  // SNOWBALL
  // =====================================

  if (item.type === "snowball") {

    image(
      snowballImage,
      item.x,
      item.y,
      70,
      70
    );
  }


  // =====================================
  // ICE CUBE
  // =====================================

  else if (item.type === "iceCube") {

    image(
      iceCubeImage,
      item.x,
      item.y,
      70,
      70
    );
  }


  // =====================================
  // ICE BRICK
  // =====================================

  else if (item.type === "iceBrick") {

    image(
      iceBrickImage,
      item.x,
      item.y,
      70,
      70
    );
  }


  // =====================================
  // SNOW BLOCK
  // =====================================

  else if (item.type === "snowBlock") {

    image(
      snowBlockImage,
      item.x,
      item.y,
      70,
      70
    );
  }


  // =====================================
  // DRAGGING HIGHLIGHT
  // =====================================

  if (buildingDragging === item) {

    rectMode(CENTER);

    noFill();

    stroke("white");

    strokeWeight(4);

    rect(
      item.x,
      item.y,
      80,
      80
    );
  }


  pop();


  // =====================================
  // ITEM NAME
  // Only show in infinite supply
  // =====================================

  if (showName) {

    push();

    fill("white");

    noStroke();

    textAlign(CENTER, CENTER);

    textSize(13);

    text(
      item.name,
      item.x,
      item.y + 50
    );

    pop();
  }
}
function drawBuildingDirectionHighlight(
  item,
  direction
) {

  push();


  // ========================================
  // PULSING COLOR
  // ========================================

  if (frameCount % 40 < 20) {

    stroke("#FFFFFF");

  }

  else {

    stroke("#3BA9FF");
  }


  strokeWeight(8);

  strokeCap(SQUARE);


  // Item is drawn at roughly 70x70
  let halfSize = 38;

  let extra = 3;


  // ========================================
  // ABOVE
  // ========================================

  if (direction === "above") {

    line(
      item.x - halfSize,
      item.y - halfSize - extra,

      item.x + halfSize,
      item.y - halfSize - extra
    );
  }


  // ========================================
  // BELOW
  // ========================================

  else if (direction === "below") {

    line(
      item.x - halfSize,
      item.y + halfSize + extra,

      item.x + halfSize,
      item.y + halfSize + extra
    );
  }


  // ========================================
  // LEFT
  // ========================================

  else if (direction === "left") {

    line(
      item.x - halfSize - extra,
      item.y - halfSize,

      item.x - halfSize - extra,
      item.y + halfSize
    );
  }


  // ========================================
  // RIGHT
  // ========================================

  else if (direction === "right") {

    line(
      item.x + halfSize + extra,
      item.y - halfSize,

      item.x + halfSize + extra,
      item.y + halfSize
    );
  }


  pop();
}

function drawBuildingSupplyItem(
  name,
  type,
  x,
  y
) {

  let supplyItem = {

    name: name,

    type: type,

    x: x,

    y: y
  };


  // ========================================
  // IS THIS THE ITEM WE NEED?
  // ========================================

  let isRequiredItem = false;


  if (
    !buildingCompleted &&
    buildingInstruction !== null &&
    buildingInstruction.moving.type === type
  ) {

    isRequiredItem = true;
  }


  // ========================================
  // HIGHLIGHT REQUIRED ITEM
  // ========================================

  if (isRequiredItem) {

    push();

    rectMode(CENTER);

    noFill();


    // Pulsing white / blue
    if (frameCount % 40 < 20) {

      stroke("#FFFFFF");

    }

    else {

      stroke("#3BA9FF");
    }


    strokeWeight(5);


    rect(
      x,
      y,
      78,
      78
    );


    pop();
  }


  // Draw actual item
  drawBuildingItem(
    supplyItem,
    true
  );
}
function newBuildingInstruction() {

  let itemTypes = [
    { name: "SNOWBALL", type: "snowball" },
    { name: "ICE CUBE", type: "iceCube" },
    { name: "ICE BRICK", type: "iceBrick" },
    { name: "SNOW BLOCK", type: "snowBlock" }
  ];


  for (let attempt = 0; attempt < 200; attempt++) {

    let targetItem = random(buildingItems);

    let possibleDirections = [];


    // ==========================
    // ABOVE
    // ==========================

    let aboveX = targetItem.x;
    let aboveY = targetItem.y - 60;

    if (
      aboveY >= 260 &&
      !buildingSpotOccupied(aboveX, aboveY)
    ) {

      possibleDirections.push("above");
    }


    // ==========================
    // BELOW
    // ==========================

    let belowX = targetItem.x;
    let belowY = targetItem.y + 60;

    if (
      belowY <= 450 &&
      !buildingSpotOccupied(belowX, belowY)
    ) {

      possibleDirections.push("below");
    }


    // ==========================
    // LEFT
    // ==========================

    let leftX = targetItem.x - 60;
    let leftY = targetItem.y;

    if (
      leftX >= 150 &&
      !buildingSpotOccupied(leftX, leftY)
    ) {

      possibleDirections.push("left");
    }


    // ==========================
    // RIGHT
    // ==========================

    let rightX = targetItem.x + 60;
    let rightY = targetItem.y;

    if (
      rightX <= 850 &&
      !buildingSpotOccupied(rightX, rightY)
    ) {

      possibleDirections.push("right");
    }


    // ==========================
    // CREATE INSTRUCTION
    // ==========================

    if (possibleDirections.length > 0) {

      let movingItem = random(itemTypes);

      let chosenDirection =
        random(possibleDirections);


      buildingInstruction = {

        moving: movingItem,

        targetId: targetItem.id,

        direction: chosenDirection

      };


      return;
    }
  }
}
function buildingSpotOccupied(x, y) {

  for (let item of buildingItems) {

    // Check whether an item already occupies
    // this grid position
    if (
      abs(x - item.x) < 20 &&
      abs(y - item.y) < 20
    ) {

      return true;
    }
  }

  return false;
}
function getBuildingTarget() {

  if (buildingInstruction === null) {
    return null;
  }

  for (let item of buildingItems) {

    if (item.id === buildingInstruction.targetId) {
      return item;
    }
  }

  return null;
}
function drawBuildingCorrectPopup() {

  if (!buildingCorrectPopup) {
    return;
  }

  if (
    millis() - buildingCorrectPopupStart >
    buildingCorrectPopupDuration
  ) {

    buildingCorrectPopup = false;
    return;
  }


  push();

  // Speech bubble
  fill("white");
  stroke("#4A90C2");
  strokeWeight(3);

  rect(
    720,
    65,
    150,
    45,
    8
  );

  // Pointer coming out of RIGHT side
  // and pointing toward Yeti
  triangle(
    870, 75,
    895, 88,
    870, 100
  );


  // Comment
  noStroke();
  fill("#17324D");

  textAlign(CENTER, CENTER);
  textSize(17);

  text(
    "CORRECT!",
    795,
    88
  );

  pop();
}

function buildingMousePressed() {

  if (buildingCompleted) {


    // ========================================
    // PLAY AGAIN
    // ========================================

    if (
      insideButton(
        350,
        430,
        300,
        55
      )
    ) {

      resetBuildingGame();

      return;
    }


    // ========================================
    // BACK TO GAMES
    // ========================================

    if (
      insideButton(
        350,
        500,
        300,
        55
      )
    ) {

      screen = "games";

      return;
    }


    return;
  }


  // Back button
  if (
    insideButton(
      30,
      30,
      130,
      55
    )
  ) {

    screen = "games";

    return;
  }

  // =========================================
  // INFINITE SUPPLY ITEMS
  // =========================================

  let supplies = [

    {
      name: "SNOWBALL",
      type: "snowball",
      x: 200,
      y: 600
    },

    {
      name: "ICE CUBE",
      type: "iceCube",
      x: 400,
      y: 600
    },

    {
      name: "ICE BRICK",
      type: "iceBrick",
      x: 600,
      y: 600
    },

    {
      name: "SNOW BLOCK",
      type: "snowBlock",
      x: 800,
      y: 600
    }

  ];


  for (let supply of supplies) {

    let d = dist(
      mouseX,
      mouseY,
      supply.x,
      supply.y
    );


    if (d < 65) {

      // Make a COPY of the supply item.
      // The original stays at the bottom.

      buildingDragging = {

        name: supply.name,

        type: supply.type,

        x: supply.x,

        y: supply.y,

        placed: false

      };

      return;
    }
  }
}


function buildingMouseDragged() {

  if (buildingDragging !== null) {

    buildingDragging.x = mouseX;

    buildingDragging.y = mouseY;

  }
}


function buildingMouseReleased() {

  releaseBuildingDraggedItem();
}


function drawBuildingCompletion() {

  // Dark overlay
  push();

  fill(23, 50, 77, 180);
  noStroke();

  rectMode(CORNER);

  rect(
    0,
    0,
    width,
    height
  );


  // =====================================
  // PIXEL VICTORY BOX
  // =====================================

  fill("#EAF9FF");

  stroke("#17324D");
  strokeWeight(8);

  rect(
    200,
    170,
    600,
    350
  );


  // Inner border
  noFill();

  stroke("#65B9DD");
  strokeWeight(5);

  rect(
    215,
    185,
    570,
    320
  );


  // =====================================
  // CONGRATULATIONS
  // =====================================

  noStroke();

  fill("#17324D");

  textAlign(CENTER, CENTER);

  textSize(42);

  text(
    "CONGRATULATIONS!",
    width / 2,
    245
  );


  textSize(22);

  text(
    "YOU COMPLETED THE BUILD!",
    width / 2,
    305
  );


  // =====================================
  // GEM REWARD
  // =====================================

  textSize(36);

  text(
    "+5 GEMS",
    width / 2,
    370
  );


  textSize(18);

  text(
    "GREAT JOB!",
    width / 2,
    415
  );

  pop();


  // =====================================
  // BACK BUTTON
  // =====================================

  drawButton(
    "BACK TO GAMES",
    350,
    445,
    300,
    55
  );

}

function drawBuildingCompletion() {

  // ========================================
  // DARK OVERLAY
  // ========================================

  push();

  fill(23, 50, 77, 150);

  noStroke();

  rect(
    0,
    0,
    width,
    height
  );


  // ========================================
  // COMPLETION BOX
  // ========================================

  fill("white");

  stroke("#4A90C2");
  strokeWeight(5);

  rect(
    230,
    150,
    540,
    370,
    25
  );


  noStroke();

  fill("#17324D");

  textAlign(CENTER, CENTER);


  // ========================================
  // TITLE
  // ========================================

  textSize(50);

  text(
    "BUILD COMPLETE!",
    width / 2,
    230
  );


  // ========================================
  // MESSAGE
  // ========================================

  textSize(24);

  text(
    "You finished your creation!",
    width / 2,
    300
  );


  // ========================================
  // GEM REWARD
  // ========================================

  textSize(32);

  text(
    "+" +
    GAME_COMPLETION_REWARD +
    " GEMS",

    width / 2,
    355
  );


  pop();


  // ========================================
  // BUTTONS
  // ========================================

  drawButton(
    "PLAY AGAIN",
    350,
    430,
    300,
    55
  );


  drawButton(
    "BACK TO GAMES",
    350,
    500,
    300,
    55
  );
}

// ============================================================
// TOWER DEFENSE GAME
// ============================================================

class TDTowerEnemy {

  constructor(type, path) {

    // ========================================
    // ENEMY TYPE
    // ========================================

    this.type = type;

    let enemyData = tdEnemyTypes[type];

    this.name = enemyData.name;

    this.requiredAttack =
      enemyData.requiredAttack;

    this.maxHealth =
      enemyData.health;

    this.health =
      this.maxHealth;

    this.speed =
      enemyData.speed;

    this.color =
      enemyData.color;


    // ========================================
    // PATH
    // ========================================

    this.path = path;

    this.pathPoint = 0;
    this.x = path[0].x;
    this.y = path[0].y;

    this.facing = "right";


    // ========================================
    // OTHER DATA
    // ========================================

    this.size = 45;

    this.reachedYeti = false;

    // Has this enemy reached the Yeti?
    this.attackingYeti = false;

    // Damage dealt to Yeti
    this.attackDamage = 10;

    // Time between attacks
    this.attackDelay = 2000;

    // When this enemy last attacked
    this.lastAttackTime = 0;

    this.attackSlot = null;
    this.waitingForSlot = false;
  }


  // ========================================
  // MOVEMENT
  // ========================================

  move() {

    let target =
      this.path[this.pathPoint + 1];


    // Reached end of path
    if (target === undefined) {

      this.reachedYeti = true;


      // Try to get an attack position
      if (this.attackSlot === null) {

        this.attackSlot =
          getOpenTowerDefenseAttackSlot(this);
      }


      // No positions available
      if (this.attackSlot === null) {

        this.waitingForSlot = true;

        return;
      }


      this.waitingForSlot = false;


      // Move toward attack position
      let dx =
        this.attackSlot.x - this.x;

      let dy =
        this.attackSlot.y - this.y;

      if (this.attackSlot.x < 500) {
        this.facing = "right";
      }

      else if (this.attackSlot.x > 500) {
        this.facing = "left";
      }

      let distance =
        dist(
          this.x,
          this.y,
          this.attackSlot.x,
          this.attackSlot.y
        );


      // Reached attack position
      if (distance < this.speed) {

        this.x = this.attackSlot.x;
        this.y = this.attackSlot.y;

        this.attackingYeti = true;

        return;
      }


      this.x +=
        (dx / distance) * this.speed;

      this.y +=
        (dy / distance) * this.speed;


      return;
    }


    let dx =
      target.x - this.x;

    let dy =
      target.y - this.y;

    if (dx < -0.01) {
      this.facing = "left";
    }

    else if (dx > 0.01) {
      this.facing = "right";
    }


    let distance =
      dist(
        this.x,
        this.y,
        target.x,
        target.y
      );


    if (distance < this.speed) {
      this.x = target.x;
      this.y = target.y;
      this.pathPoint++;
    }

    else {

      this.x +=
        (dx / distance) * this.speed;

      this.y +=
        (dy / distance) * this.speed;
    }
  }

  attackYeti() {

    if (!this.attackingYeti) {
      return;
    }


    // Wait between attacks
    if (
      millis() - this.lastAttackTime
      >= this.attackDelay
    ) {

      tdYetiHealth -= this.attackDamage;

      this.lastAttackTime = millis();


      // Don't allow negative health
      if (tdYetiHealth < 0) {
        tdYetiHealth = 0;
      }


      // Check if Yeti died
      if (tdYetiHealth <= 0) {

        tdGameOver = true;
      }
    }
  }


  // ========================================
  // DRAW
  // ========================================

  display() {
    push();

    rectMode(CENTER);

    // -------------------------
    // ENEMY SPRITE
    // -------------------------

    let enemySprite =
      tdEnemySprites[this.type][this.facing];

    imageMode(CENTER);

    if (enemySprite) {

      image(
        enemySprite,
        this.x,
        this.y,
        55,
        55
      );

    }

    // -------------------------
    // HEALTH BAR
    // -------------------------

    let healthPercent =
      this.health / this.maxHealth;


    // Background
    fill("#333333");

    rect(
      this.x,
      this.y - 35,
      50,
      8
    );


    // Health
    fill("#7ED957");

    rectMode(CORNER);

    rect(
      this.x - 25,
      this.y - 39,
      50 * healthPercent,
      8
    );


    // -------------------------
    // REQUIRED FINGER
    // -------------------------

    fill("black");
    noStroke();

    textAlign(CENTER, CENTER);
    textSize(12);

    text(
      this.requiredAttack.toUpperCase(),
      this.x,
      this.y + 35
    );


    pop();
  }
}

function drawTowerDefenseBackground() {

  if (!towerDefenseMapImage) {
    background("#BCE9FF");
    return;
  }

  push();

  imageMode(CORNER);

  image(
    towerDefenseMapImage,
    0,
    0,
    width,
    height
  );

  pop();
}

function drawTowerDefenseForeground() {

  if (!towerDefenseTreesImage) {
    return;
  }

  push();

  imageMode(CORNER);

  image(
    towerDefenseTreesImage,
    0,
    0,
    width,
    height
  );

  pop();
}

function drawTowerDefenseYetiHealth() {

  let x = 350;
  let y = 25;

  let barWidth = 300;
  let barHeight = 28;

  let segments = 10;

  let healthPerSegment =
    tdYetiMaxHealth / segments;

  let filledSegments =
    ceil(
      tdYetiHealth /
      healthPerSegment
    );

  let segmentWidth =
    barWidth / segments;


  push();


  // ========================================
  // LABEL
  // ========================================

  fill("#17324D");

  noStroke();

  textAlign(CENTER, CENTER);

  textSize(16);

  text(
    "YETI HEALTH",
    x + barWidth / 2,
    y - 10
  );


  // ========================================
  // OUTER BORDER
  // ========================================

  fill("#17324D");

  rect(
    x - 4,
    y + 4,
    barWidth + 8,
    barHeight + 8
  );


  // ========================================
  // HEALTH SEGMENTS
  // ========================================

  for (
    let i = 0;
    i < segments;
    i++
  ) {


    if (i < filledSegments) {

      fill("#7ED957");
    }

    else {

      fill("#D9D9D9");
    }


    stroke("#17324D");

    strokeWeight(2);


    rect(
      x + i * segmentWidth,
      y + 8,
      segmentWidth,
      barHeight
    );
  }


  // ========================================
  // HEALTH NUMBER
  // ========================================

  noStroke();

  fill("#17324D");

  textSize(14);

  text(
    tdYetiHealth +
    " / " +
    tdYetiMaxHealth,

    x + barWidth / 2,
    y + 55
  );


  pop();
}

// ============================================================
// TOWER DEFENSE MOVEMENT PATHS
// ============================================================

function drawTowerDefenseMouseCoordinates() {

  push();

  // Small box in bottom-center
  let boxX = 430;
  let boxY = 645;
  let boxWidth = 140;
  let boxHeight = 40;

  fill("white");
  stroke("#17324D");
  strokeWeight(3);

  rect(
    boxX,
    boxY,
    boxWidth,
    boxHeight
  );

  noStroke();
  fill("#17324D");

  textAlign(CENTER, CENTER);
  textSize(16);

  text(
    "X: " + round(mouseX) +
    "  Y: " + round(mouseY),

    boxX + boxWidth / 2,
    boxY + boxHeight / 2
  );

  pop();
}

// ============================================================
// LEFT PATH
// ============================================================

const tdLeftPath = [

  // Enter from left
  { x: -40, y: 645 },
  { x: 65, y: 645 },

  // Curve upward
  { x: 145, y: 550 },
  { x: 125, y: 475 },

  // Left loop
  { x: 95, y: 415 },
  { x: 90, y: 366 },
  { x: 115, y: 330 },
  { x: 165, y: 350 },
  { x: 205, y: 400 },
  { x: 227, y: 430 },

  // Bottom of loop
  { x: 275, y: 435 },
  { x: 325, y: 415 },
  { x: 347, y: 350 },

  // Head back upward
  { x: 341, y: 250 },
  { x: 370, y: 205 },

  // Merge near Yeti
  { x: 420, y: 195 },
  { x: 455, y: 195 },
  { x: 495, y: 185 }

];


// ============================================================
// BOTTOM / CENTER PATH
// ============================================================

const tdBottomPath = [

  // Spawn below screen
  { x: 325, y: 740 },

  // Follow road upward/right
  { x: 310, y: 685 },
  { x: 300, y: 640 },
  { x: 315, y: 580 },
  { x: 355, y: 557 },
  { x: 450, y: 545 },

  // Road begins curving upward
  { x: 510, y: 500 },
  { x: 540, y: 455 },
  { x: 547, y: 410 },

  // Follow central curve
  { x: 520, y: 350 },
  { x: 495, y: 315 },
  { x: 470, y: 285 },
  { x: 470, y: 245 },

  // Merge near Yeti
  { x: 475, y: 215 },
  { x: 485, y: 195 },
  { x: 495, y: 185 }

];


// ============================================================
// RIGHT PATH
// ============================================================

const tdRightPath = [

  // Spawn from bottom-right road
  { x: 875, y: 740 },
  { x: 885, y: 690 },
  { x: 890, y: 640 },

  // Bridge
  { x: 865, y: 585 },
  { x: 825, y: 525 },

  // Road turns left
  { x: 810, y: 478 },
  { x: 765, y: 465 },
  { x: 700, y: 455 },

  // Begin climbing right curve
  { x: 660, y: 430 },
  { x: 665, y: 388 },
  { x: 685, y: 345 },

  // Upper-right bend
  { x: 700, y: 315 },
  { x: 707, y: 272 },
  { x: 676, y: 230 },

  // Turn toward Yeti
  { x: 660, y: 192 },
  { x: 630, y: 200 },
  { x: 565, y: 232 },
  { x: 535, y: 200 },

  // Yeti
  { x: 495, y: 185 }

];

function drawTowerDefensePauseOverlay() {

  if (!tdPaused) {
    return;
  }


  push();


  // ========================================
  // DARKEN GAME
  // ========================================

  fill(
    0,
    0,
    0,
    130
  );

  noStroke();

  rect(
    0,
    0,
    width,
    height
  );


  // ========================================
  // PAUSE BOX
  // ========================================

  fill("white");

  stroke("#4A90C2");
  strokeWeight(5);

  rect(
    325,
    220,
    350,
    220,
    25
  );


  noStroke();

  fill("#17324D");

  textAlign(CENTER, CENTER);


  textSize(50);

  text(
    "PAUSED",
    width / 2,
    285
  );


  textSize(18);

  text(
    "Take your time!",
    width / 2,
    335
  );


  pop();


  // IMPORTANT:
  // Draw PLAY after shading the screen
  drawButton(
    "PLAY",
    430,
    370,
    140,
    50
  );
}

function resetTowerDefenseGame() {

  for (let slot of tdAttackSlots) {
    slot.enemy = null;
  }

  tdEndlessMode = false;

  tdEnemies = [];
  tdRound = 1;

  tdKills = 0;
  tdIceAgeCharge = 0;

  tdPaused = false;

  tdEnemiesToSpawn = 0;
  tdEnemiesSpawned = 0;
  tdWaveActive = false;
  tdLastSpawnTime = 0;
  tdNextRoundTime = 0;

  tdYetiHealth = tdYetiMaxHealth;

  tdGameOver = false;

  tdInitialized = true;

  tdVictory = false;

  tdVictoryRewardGiven = false;


  // Start first round
  startTowerDefenseRound();
}

function startTowerDefenseRound() {

  if (tdRound > tdHighestRound) {

    tdHighestRound = tdRound;
  }

  // Number of enemies increases each round
  tdEnemiesToSpawn =
    3 + tdRound;


  tdSpawnDelay =
    max(
      600,
      1800 - tdRound * 150
    );


  tdEnemiesSpawned = 0;
  tdWaveActive = true;
  tdLastSpawnTime = millis();
  createPopup("Round " + tdRound + "!");
}

function getTowerDefenseOpenPaths() {
  let paths = [tdBottomPath];
  if (tdRound >= 2) paths.push(tdLeftPath);
  if (tdRound >= 3) paths.push(tdRightPath);
  return paths;
}

function spawnTowerDefenseEnemy() {

  let openPaths =
    getTowerDefenseOpenPaths();


  // Pick random open path
  let chosenPath =
    random(openPaths);


  // ========================================
  // AVAILABLE ENEMY TYPES
  // ========================================

  let availableEnemies = [];


  // Round 1
  availableEnemies.push("goblin");


  // Round 2
  if (tdRound >= 2) {

    availableEnemies.push("slime");
  }


  // Round 3
  if (tdRound >= 3) {

    availableEnemies.push("spirit");
  }


  // Round 4
  if (tdRound >= 4) {

    availableEnemies.push("wraith");
  }


  // Pick random available enemy
  let chosenType =
    random(availableEnemies);


  // Spawn it
  tdEnemies.push(
    new TDTowerEnemy(
      chosenType,
      chosenPath
    )
  );


  tdEnemiesSpawned++;
}

function toggleTowerDefensePause() {

  // ========================================
  // PAUSE
  // ========================================

  if (!tdPaused) {

    tdPaused = true;

    tdPauseStartTime = millis();
  }


  // ========================================
  // RESUME
  // ========================================

  else {

    let pausedDuration =
      millis() - tdPauseStartTime;


    // Fix enemy attack timers
    for (let enemy of tdEnemies) {

      enemy.lastAttackTime +=
        pausedDuration;
    }


    // Fix spawn timer
    tdLastSpawnTime +=
      pausedDuration;


    // Fix next-round timer
    tdNextRoundTime +=
      pausedDuration;


    // Fix attack animation timer
    tdAttackEffectStart +=
      pausedDuration;


    tdPaused = false;
  }
}

function getOpenTowerDefenseAttackSlot(enemy) {

  for (let slot of tdAttackSlots) {

    if (slot.enemy === null) {

      slot.enemy = enemy;

      return slot;
    }
  }

  return null;
}


function releaseTowerDefenseAttackSlot(enemy) {

  for (let slot of tdAttackSlots) {

    if (slot.enemy === enemy) {

      slot.enemy = null;

      return;
    }
  }
}

function drawTowerDefenseGameOver() {

  fill("white");

  stroke("#4A90C2");
  strokeWeight(5);

  rect(
    250,
    150,
    500,
    400,
    25
  );


  noStroke();

  fill("black");

  textAlign(CENTER, CENTER);


  textSize(50);

  text(
    "GAME OVER",
    width / 2,
    220
  );


  textSize(23);

  text(
    "The Yeti needs your help!",
    width / 2,
    280
  );


  textSize(18);

  text(
    "Round: " + tdRound,
    width / 2,
    320
  );


  text(
    "Highest Round: " +
    tdHighestRound,

    width / 2,
    350
  );


  // ========================================
  // REVIVE
  // ========================================

  drawButton(
    "REVIVE - " +
    tdReviveCost +
    " GEMS",

    350,
    390,
    300,
    55
  );


  // ========================================
  // TRY AGAIN
  // ========================================

  drawButton(
    "TRY AGAIN",
    350,
    460,
    300,
    55
  );


  // ========================================
  // BACK
  // ========================================

  drawButton(
    "BACK TO GAMES",
    350,
    530,
    300,
    55
  );
}

function reviveTowerDefenseYeti() {

  // ========================================
  // CHECK GEMS
  // ========================================

  if (gems < tdReviveCost) {

    createPopup(
      "Not enough gems!"
    );

    return;
  }


  gems -= tdReviveCost;


  // ========================================
  // FULL HEALTH
  // ========================================

  tdYetiHealth =
    tdYetiMaxHealth;


  // ========================================
  // REMOVE ENEMIES CURRENTLY ATTACKING
  // ========================================

  for (
    let i = tdEnemies.length - 1;
    i >= 0;
    i--
  ) {

    let enemy =
      tdEnemies[i];


    if (
      enemy.attackingYeti ||
      enemy.attackSlot !== null
    ) {

      releaseTowerDefenseAttackSlot(
        enemy
      );

      tdEnemies.splice(
        i,
        1
      );
    }
  }


  // ========================================
  // CLEAR SLOTS
  // ========================================

  for (let slot of tdAttackSlots) {

    slot.enemy = null;
  }


  // ========================================
  // RESUME GAME
  // ========================================

  tdGameOver = false;

  tdPaused = false;


  createPopup(
    "Yeti revived!"
  );
}

function updateTowerDefenseWave() {
  if (tdWaveActive) {
    if (tdEnemiesSpawned < tdEnemiesToSpawn) {
      if (millis() - tdLastSpawnTime >= tdSpawnDelay) {
        spawnTowerDefenseEnemy();
        tdLastSpawnTime = millis();
      }
    }


    // ========================================
    // CHECK IF ROUND IS OVER
    // ========================================

    else if (
      tdEnemies.length === 0
    ) {

      tdWaveActive = false;


      // ========================================
      // FINAL ROUND COMPLETE
      // ========================================

      if (
        tdRound >= tdMaxRounds &&
        !tdEndlessMode
      ) {

        tdVictory = true;


        if (!tdVictoryRewardGiven) {

          gems +=
            tdVictoryGemReward;

          tdVictoryRewardGiven =
            true;
        }


        return;
      }


      // ========================================
      // NORMAL ROUND COMPLETE
      // ========================================

      tdNextRoundTime =
        millis();


      createPopup(
        "Round " +
        tdRound +
        " complete!"
      );
    }
  }


  // ========================================
  // WAITING FOR NEXT ROUND
  // ========================================

  else {

    if (tdVictory) {
      return;
    }

    if (
      millis() - tdNextRoundTime
      >= tdRoundDelay
    ) {

      tdRound++;

      startTowerDefenseRound();
    }
  }
}

function towerDefenseScreen() {

  drawTowerDefenseBackground();

  //used to map paths
  //drawTowerDefensePaths();

  if (tdGameOver) {

    drawTowerDefenseGameOver();

    return;
  }


  if (tdVictory) {

    drawTowerDefenseVictory();

    return;
  }

  // ========================================
  // PATHS
  // ========================================



  if (!tdPaused) {

    updateTowerDefenseWave();

    updateTowerDefenseEnemies();

  }

  else {

    // Still draw enemies while paused
    drawTowerDefenseEnemiesPaused();
  }


  // ========================================
  // YETI
  // ========================================

  drawYeti(
    495,
    139,
    3
  );

  // ========================================
  // FOREGROUND TREES
  // ========================================

  drawTowerDefenseForeground();

  drawIceAgeMeter();

  // ========================================
  // ROUND DISPLAY
  // ========================================

  fill("black");
  noStroke();

  textAlign(RIGHT, TOP);
  textSize(25);

  text(
    "ROUND " + tdRound,
    960,
    30
  );
  textSize(16);

  text(
    "BEST: " + tdHighestRound,
    960,
    90
  );


  // ========================================
  // ENEMIES REMAINING
  // ========================================

  textSize(18);

  let enemiesRemaining =
    tdEnemiesToSpawn -
    tdEnemiesSpawned +
    tdEnemies.length;

  text(
    "ENEMIES: " + enemiesRemaining,
    960,
    65
  );

  // ========================================
  // TEMPORARY ATTACK CONTROLS
  // ========================================

  push();

  fill("black");
  noStroke();

  textAlign(LEFT, BOTTOM);
  textSize(14);

  text(
    "1 INDEX  |  2 MIDDLE  |  3 RING  |  4 PINKY",
    30,
    675
  );

  pop();


  // ========================================
  // YETI HEALTH
  // ========================================

  drawTowerDefenseYetiHealth();

  // ========================================
  // PAUSE / PLAY BUTTON
  // ========================================

  if (tdPaused) {

    drawButton(
      "PLAY",
      175,
      30,
      130,
      55
    );

  }

  if (!tdPaused) {

    drawButton(
      "PAUSE",
      175,
      30,
      130,
      55
    );
  }

  drawIceAgeEffect();

  // ========================================
  // BACK BUTTON
  // ========================================

  drawBackButton();

  drawPlayerPointer();

  drawTowerDefensePauseOverlay()

  //used for path drawing
  //drawTowerDefenseMouseCoordinates();
}

function drawPlayerPointer() {

  if (
    playerInputMode !== "hand" ||
    handLandmarks.length === 0
  ) {
    return;
  }


  push();

  rectMode(CENTER);


  // ========================================
  // OUTER TARGET
  // ========================================

  noFill();

  stroke("white");
  strokeWeight(4);

  rect(
    playerPointerX,
    playerPointerY,
    36,
    36
  );


  // ========================================
  // INNER TARGET
  // ========================================

  stroke("#3BA9FF");
  strokeWeight(3);

  rect(
    playerPointerX,
    playerPointerY,
    22,
    22
  );


  // ========================================
  // CENTER
  // ========================================

  noStroke();

  if (
    indexPinching ||
    middlePinching ||
    ringPinching ||
    pinkyPinching
  ) {

    fill("#FFFFFF");

    rect(
      playerPointerX,
      playerPointerY,
      12,
      12
    );

  }

  else {

    fill("#3BA9FF");

    rect(
      playerPointerX,
      playerPointerY,
      6,
      6
    );
  }


  pop();
}

// ============================================================
// PLAYER ATTACK INPUTS
// ============================================================

function useIndexAttack() {

  towerDefenseAttack(
    "index",
    "ICE SWORD"
  );
}


function useMiddleAttack() {

  towerDefenseAttack(
    "middle",
    "ICE SPIKE"
  );
}


function useRingAttack() {

  towerDefenseAttack(
    "ring",
    "BLUE LIGHTNING"
  );
}


function usePinkyAttack() {

  towerDefenseAttack(
    "pinky",
    "ICE TORNADO"
  );
}


function useIceAge() {

  activateIceAge();
}

function activateIceAge() {

  if (tdPaused || tdGameOver) {
    return;
  }


  if (
    tdIceAgeCharge <
    tdIceAgeKillsNeeded
  ) {

    createPopup(
      "ICE AGE isn't ready yet!"
    );

    return;
  }


  // Activate effect
  tdIceAgeEffect = true;

  tdIceAgeEffectStart =
    millis();


  // Release every attack slot
  for (let enemy of tdEnemies) {

    releaseTowerDefenseAttackSlot(
      enemy
    );
  }


  // Destroy all enemies currently on map
  tdEnemies = [];


  // Reset charge
  tdIceAgeCharge = 0;


  createPopup("ICE AGE!");
}

function updateTowerDefenseEnemies() {

  tdTargetEnemy = null;


  // ========================================
  // FIND CLOSEST ENEMY TO CURSOR
  // ========================================

  tdTargetEnemy = null;

  let closestDistance = Infinity;


  for (let enemy of tdEnemies) {

    let distanceFromPointer =
      dist(
        playerPointerX,
        playerPointerY,
        enemy.x,
        enemy.y
      );


    // Pointer must actually be over enemy
    if (
      distanceFromPointer <
      enemy.size / 2 + 10
    ) {


      // Pick whichever enemy center
      // is closest to the cursor
      if (
        distanceFromPointer <
        closestDistance
      ) {

        closestDistance =
          distanceFromPointer;

        tdTargetEnemy =
          enemy;
      }
    }
  }


  // ========================================
  // UPDATE ENEMIES
  // ========================================

  for (let i = tdEnemies.length - 1; i >= 0; i--) {
    let enemy = tdEnemies[i];


    // Only move if enemy hasn't reached Yeti
    if (!enemy.attackingYeti) {

      enemy.move();
    }


    // Attack Yeti if enemy reached him
    enemy.attackYeti();


    enemy.display();


    // ========================================
    // TARGET HIGHLIGHT
    // ========================================

    if (enemy === tdTargetEnemy) {

      push();


      // Outer targeting box
      noFill();

      stroke("white");

      strokeWeight(4);

      rectMode(CENTER);

      rect(
        enemy.x,
        enemy.y,
        enemy.size + 18,
        enemy.size + 18
      );


      // Small corner markers
      stroke("#17324D");

      strokeWeight(3);


      let targetSize =
        enemy.size + 26;


      // Top left
      line(
        enemy.x - targetSize / 2,
        enemy.y - targetSize / 2,
        enemy.x - targetSize / 2 + 10,
        enemy.y - targetSize / 2
      );

      line(
        enemy.x - targetSize / 2,
        enemy.y - targetSize / 2,
        enemy.x - targetSize / 2,
        enemy.y - targetSize / 2 + 10
      );


      // Top right
      line(
        enemy.x + targetSize / 2,
        enemy.y - targetSize / 2,
        enemy.x + targetSize / 2 - 10,
        enemy.y - targetSize / 2
      );

      line(
        enemy.x + targetSize / 2,
        enemy.y - targetSize / 2,
        enemy.x + targetSize / 2,
        enemy.y - targetSize / 2 + 10
      );


      // Bottom left
      line(
        enemy.x - targetSize / 2,
        enemy.y + targetSize / 2,
        enemy.x - targetSize / 2 + 10,
        enemy.y + targetSize / 2
      );

      line(
        enemy.x - targetSize / 2,
        enemy.y + targetSize / 2,
        enemy.x - targetSize / 2,
        enemy.y + targetSize / 2 - 10
      );


      // Bottom right
      line(
        enemy.x + targetSize / 2,
        enemy.y + targetSize / 2,
        enemy.x + targetSize / 2 - 10,
        enemy.y + targetSize / 2
      );

      line(
        enemy.x + targetSize / 2,
        enemy.y + targetSize / 2,
        enemy.x + targetSize / 2,
        enemy.y + targetSize / 2 - 10
      );


      pop();
    }
  }


  drawTowerDefenseAttackEffect();
}

function drawTowerDefenseEnemiesPaused() {

  // ========================================
  // FIND CLOSEST ENEMY TO CURSOR
  // ========================================

  tdTargetEnemy = null;

  let closestDistance = Infinity;


  for (let enemy of tdEnemies) {

    let distanceFromPointer =
      dist(
        playerPointerX,
        playerPointerY,
        enemy.x,
        enemy.y
      );


    // Pointer must be close enough to enemy
    if (
      distanceFromPointer <
      enemy.size / 2 + 10
    ) {

      // If this enemy is closer than the
      // current targeted enemy, target it
      if (
        distanceFromPointer <
        closestDistance
      ) {

        closestDistance =
          distanceFromPointer;

        tdTargetEnemy =
          enemy;
      }
    }
  }


  // ========================================
  // DRAW ALL ENEMIES
  // ========================================

  for (let enemy of tdEnemies) {

    // Draw enemy without moving it
    enemy.display();


    // ========================================
    // TARGET HIGHLIGHT
    // ========================================

    if (enemy === tdTargetEnemy) {

      push();

      noFill();

      stroke("white");
      strokeWeight(4);

      rectMode(CENTER);

      rect(
        enemy.x,
        enemy.y,
        enemy.size + 18,
        enemy.size + 18
      );

      pop();
    }
  }
}

function drawTowerDefenseVictory() {

  push();

  fill(
    255,
    255,
    255,
    235
  );

  stroke("#4A90C2");
  strokeWeight(5);

  rect(
    230,
    150,
    540,
    370,
    25
  );


  noStroke();

  fill("#17324D");

  textAlign(CENTER, CENTER);


  textSize(55);

  text(
    "YETI SAVED!",
    width / 2,
    230
  );


  textSize(28);

  text(
    "You completed all " +
    tdMaxRounds +
    " rounds!",

    width / 2,
    305
  );


  textSize(32);

  text(
    "+" +
    tdVictoryGemReward +
    " GEMS",

    width / 2,
    355
  );


  textSize(20);

  text(
    "Enemies defeated: " +
    tdKills,

    width / 2,
    395
  );


  pop();

  fill("#17324D");

  textAlign(CENTER, CENTER);

  textSize(18);

  text(
    "Highest Round: " +
    tdHighestRound,

    width / 2,
    410
  );

  drawButton(
    "CONTINUE PLAYING",
    350,
    430,
    300,
    55
  );


  drawButton(
    "PLAY AGAIN",
    350,
    500,
    300,
    55
  );


  drawButton(
    "BACK TO GAMES",
    350,
    570,
    300,
    55
  );
}

function keyPressed() {

  if (screen !== "towerDefense") {
    return;
  }


  // Index
  if (key === "1") {

    useIndexAttack();
  }


  // Middle
  else if (key === "2") {

    useMiddleAttack();
  }


  // Ring
  else if (key === "3") {

    useRingAttack();
  }


  // Pinky
  else if (key === "4") {

    usePinkyAttack();
  }


  // Ice Age
  else if (key === "5") {

    useIceAge();
  }
}

function drawIceAgeEffect() {

  if (!tdIceAgeEffect) {
    return;
  }


  let elapsed =
    millis() - tdIceAgeEffectStart;


  if (
    elapsed >
    tdIceAgeEffectDuration
  ) {

    tdIceAgeEffect = false;

    return;
  }


  push();


  // ========================================
  // FREEZE SCREEN
  // ========================================

  fill(
    80,
    190,
    255,
    180
  );

  noStroke();

  rect(
    0,
    0,
    width,
    height
  );


  // ========================================
  // TEMPORARY ICE PARTICLES
  // ========================================

  fill(
    255,
    255,
    255,
    190
  );


  for (let i = 0; i < 35; i++) {

    let snowX =
      (i * 83 + frameCount * 2)
      % width;

    let snowY =
      (i * 47 + frameCount * 3)
      % height;

    circle(
      snowX,
      snowY,
      8
    );
  }


  // ========================================
  // TEXT
  // ========================================

  fill("white");

  stroke("#17324D");
  strokeWeight(5);

  textAlign(CENTER, CENTER);

  textSize(80);

  text(
    "ICE AGE!",
    width / 2,
    height / 2
  );


  noStroke();

  textSize(22);

  text(
    "ALL ENEMIES FROZEN!",
    width / 2,
    height / 2 + 70
  );


  pop();
}

function drawIceAgeMeter() {

  let x = 680;
  let y = 645;

  let barWidth = 280;
  let barHeight = 30;

  let segments = tdIceAgeKillsNeeded;

  let segmentWidth =
    barWidth / segments;


  push();


  // ========================================
  // TITLE
  // ========================================

  fill("#17324D");
  noStroke();

  textAlign(CENTER, CENTER);
  textSize(17);


  if (
    tdIceAgeCharge >=
    tdIceAgeKillsNeeded
  ) {

    text(
      "ICE AGE READY! - OPEN HAND",
      x + barWidth / 2,
      y - 18
    );
  }

  else {

    text(
      "ICE AGE",
      x + barWidth / 2,
      y - 18
    );
  }


  // ========================================
  // OUTER BORDER
  // ========================================

  fill("#17324D");

  rect(
    x - 4,
    y - 4,
    barWidth + 8,
    barHeight + 8
  );


  // ========================================
  // EMPTY BAR
  // ========================================

  fill("#D8F2FF");

  rect(
    x,
    y,
    barWidth,
    barHeight
  );


  // ========================================
  // PIXEL SEGMENTS
  // ========================================

  for (
    let i = 0;
    i < segments;
    i++
  ) {

    // Filled segment
    if (i < tdIceAgeCharge) {

      fill("#3BA9FF");
    }

    // Empty segment
    else {

      fill("#D8F2FF");
    }


    stroke("#17324D");
    strokeWeight(2);

    rect(
      x + i * segmentWidth,
      y,
      segmentWidth,
      barHeight
    );
  }


  pop();
}

function towerDefenseAttack(
  attackType,
  attackName
) {

  // DON'T ATTACK WHILE PAUSED
  if (tdPaused) {

    createPopup("Game is paused!");

    return;
  }


  // No enemy targeted
  if (tdTargetEnemy === null) {

    createPopup(
      "Move over an enemy first!"
    );

    return;
  }


  // ========================================
  // CORRECT ATTACK
  // ========================================

  if (
    tdTargetEnemy.requiredAttack ===
    attackType
  ) {

    // Damage enemy
    tdTargetEnemy.health--;


    // Create temporary attack effect
    tdAttackEffect = {

      x: tdTargetEnemy.x,
      y: tdTargetEnemy.y,

      attackType: attackType,
      attackName: attackName

    };

    tdAttackEffectStart = millis();


    // ========================================
    // ENEMY DIED
    // ========================================

    if (tdTargetEnemy.health <= 0) {

      releaseTowerDefenseAttackSlot(
        tdTargetEnemy
      );

      let enemyIndex =
        tdEnemies.indexOf(tdTargetEnemy);


      if (enemyIndex !== -1) {

        tdEnemies.splice(
          enemyIndex,
          1
        );
      }


      tdKills++;
      tdIceAgeCharge++;

      createPopup(
        tdTargetEnemy.name +
        " defeated!"
      );


      tdTargetEnemy = null;
    }
  }


  // ========================================
  // WRONG ATTACK
  // ========================================

  else {

    createPopup(
      "Try a different finger!"
    );
  }
}

function drawTowerDefenseAttackEffect() {

  if (tdAttackEffect === null) {
    return;
  }


  // Has effect expired?
  if (
    millis() - tdAttackEffectStart >
    tdAttackEffectDuration
  ) {

    tdAttackEffect = null;

    return;
  }


  let x = tdAttackEffect.x;
  let y = tdAttackEffect.y;


  push();

  imageMode(CENTER);
  noStroke();

  // ICE SWORD SWING
  if (tdAttackEffect.attackType === "index") {

    let elapsed = millis() - tdAttackEffectStart;

    // Sword animation lasts 500 milliseconds
    let progress = constrain(elapsed / 500, 0, 1);

    // Swing from upright to diagonal and back
    let angle = sin(progress * PI) * radians(55);

    // Only show the sword during its swing
    if (elapsed < 500) {

      push();

      // Set pivot point at the bottom of the sword
      translate(x, y + 30);

      // Rotate the sword
      rotate(angle);

      // Draw sword with its handle at the pivot
      image(
        tdSwordSprite,
        0,
        -40,
        55,
        80
      );

      pop();
    }
  }

  // ICE SPIKE SPRITE SHEET
  else if (tdAttackEffect.attackType === "middle") {
    let elapsed = millis() - tdAttackEffectStart;

    // Show frame 1 immediately, then switch to frame 2 after 150ms
    let sourceY = elapsed < 150 ? 0 : 128;

    image(
      tdIceSpikeSprite,
      x,
      y,
      80,
      80,
      0,
      sourceY,
      128,
      128
    );
  }

  // LIGHTNING BOLT
  else if (tdAttackEffect.attackType === "ring") {

    image(
      tdLightningSprite,
      x,
      y,
      80,
      80
    );

  }

  // TORNADO
  else if (tdAttackEffect.attackType === "pinky") {

    image(
      tdTornadoSprite,
      x,
      y,
      100,
      100
    );

  }

  pop();
}

//in use for positioning
function drawTowerDefensePaths() {

  drawDebugTDPath(
    tdLeftPath,
    "#FF0000"
  );

  drawDebugTDPath(
    tdBottomPath,
    "#00AA00"
  );

  drawDebugTDPath(
    tdRightPath,
    "#0066FF"
  );
}

function drawDebugTDPath(path, pathColor) {

  push();

  noFill();

  stroke(pathColor);
  strokeWeight(4);


  // Connect all points
  beginShape();

  for (let point of path) {

    vertex(
      point.x,
      point.y
    );
  }

  endShape();


  // Draw individual waypoints
  fill(pathColor);
  noStroke();


  for (let point of path) {

    circle(
      point.x,
      point.y,
      10
    );
  }


  pop();
}



// ============================================================
// BUY ICEBOX
// ============================================================

function buyBox(rarity, price) {

  // Check if player has enough gems
  if (gems >= price) {

    gems -= price;

    startBoxOpening(rarity);
  }

  else {
    createPopup("Not enough gems!");
  }
}


// ============================================================
// START BOX OPENING
// ============================================================

function startBoxOpening(rarity) {

  let possibleRewards = [];


  // Find cosmetics of correct rarity
  for (let cosmetic of cosmetics) {

    if (cosmetic.rarity === rarity) {

      possibleRewards.push(cosmetic);
    }
  }


  // Pick actual reward
  boxReward = random(possibleRewards);


  // Cosmetic shown when animation starts
  displayedCosmetic = random(cosmetics);


  // Reset animation
  boxOpening = true;

  boxFinished = false;

  numberOfSwitches = 0;

  switchDelay = 50;

  lastSwitchTime = millis();


  // Go to opening screen
  screen = "boxOpening";
}


// ============================================================
// UPDATE BOX ANIMATION
// ============================================================

function updateBoxAnimation() {

  // Has enough time passed to change item?
  if (millis() - lastSwitchTime > switchDelay) {

    // Display random cosmetic
    displayedCosmetic = random(cosmetics);


    numberOfSwitches++;


    // Slow animation down
    switchDelay += 12;


    lastSwitchTime = millis();


    // -------------------------
    // FINISH
    // -------------------------

    if (numberOfSwitches >= maxSwitches) {

      boxOpening = false;

      boxFinished = true;


      // Show real reward
      displayedCosmetic = boxReward;


      // Give reward to player
      giveCosmetic(boxReward);
    }
  }
}


// ============================================================
// GIVE COSMETIC
// ============================================================

function giveCosmetic(cosmetic) {

  if (!ownedCosmetics.includes(cosmetic.name)) {

    ownedCosmetics.push(cosmetic.name);

  }

  else {

    gems += 25;

    createPopup("Duplicate! +25 Gems!");
  }
}


// ============================================================
// WATCH AD
// ============================================================

function watchAd() {

  // Placeholder until a real ad system exists

  gems += AD_GEM_REWARD;

  createPopup(
    "+" +
    AD_GEM_REWARD +
    " GEMS!"
  );
}

// ============================================================
// POPUP MESSAGES
// ============================================================

function createPopup(message) {

  popupMessage = message;
  popupStartTime = millis();
  showPopup = true;
}


function drawPopup() {

  if (showPopup) {

    if (
      millis() - popupStartTime >
      popupDuration
    ) {

      showPopup = false;

      return;
    }


    push();


    // ========================================
    // SMALL POPUP
    // ========================================

    let popupWidth = 280;
    let popupHeight = 50;

    let popupX = 30;
    let popupY = 155;


    fill("white");

    stroke("#4A90C2");
    strokeWeight(3);

    rect(
      popupX,
      popupY,
      popupWidth,
      popupHeight,
      12
    );


    // ========================================
    // TEXT
    // ========================================

    noStroke();

    fill("black");

    textAlign(CENTER, CENTER);

    textSize(17);

    text(
      popupMessage,

      popupX + popupWidth / 2,
      popupY + popupHeight / 2
    );


    pop();
  }
}

// ============================================================
// DRAW BUTTON
// ============================================================

function drawButton(label, x, y, w, h) {

  let hovering =
    mouseX > x &&
    mouseX < x + w &&
    mouseY > y &&
    mouseY < y + h;


  let corner = 8;


  push();


  // ========================================
  // PIXEL SHADOW
  // ========================================

  noStroke();

  fill("#17324D");

  beginShape();

  vertex(x + corner + 6, y + 6);
  vertex(x + w - corner + 6, y + 6);

  vertex(x + w + 6, y + corner + 6);
  vertex(x + w + 6, y + h - corner + 6);

  vertex(x + w - corner + 6, y + h + 6);
  vertex(x + corner + 6, y + h + 6);

  vertex(x + 6, y + h - corner + 6);
  vertex(x + 6, y + corner + 6);

  endShape(CLOSE);


  // ========================================
  // BUTTON
  // ========================================

  if (hovering) {
    fill("#DFF5FF");
  }

  else {
    fill("white");
  }


  stroke("#4A90C2");

  strokeWeight(4);


  beginShape();

  vertex(x + corner, y);
  vertex(x + w - corner, y);

  vertex(x + w, y + corner);
  vertex(x + w, y + h - corner);

  vertex(x + w - corner, y + h);
  vertex(x + corner, y + h);

  vertex(x, y + h - corner);
  vertex(x, y + corner);

  endShape(CLOSE);


  // ========================================
  // TEXT
  // ========================================

  noStroke();

  fill("#17324D");

  textAlign(CENTER, CENTER);

  textSize(22);

  text(
    label,
    x + w / 2,
    y + h / 2
  );


  pop();
}


// ============================================================
// DRAW TITLE
// ============================================================

function drawTitle(title) {

  fill("white");

  stroke("#4A90C2");

  strokeWeight(4);


  textAlign(CENTER, CENTER);

  textSize(55);


  text(
    title,
    width / 2,
    80
  );


  noStroke();
}


// ============================================================
// DRAW BACK BUTTON
// ============================================================

function drawBackButton() {

  drawButton(
    "BACK",
    30,
    30,
    130,
    55
  );
}


// ============================================================
// CHECK IF MOUSE IS INSIDE BUTTON
// ============================================================

function insideButton(x, y, w, h) {

  return (
    mouseX > x &&
    mouseX < x + w &&
    mouseY > y &&
    mouseY < y + h
  );
}

function startMusic() {

  if (musicTrack && !musicTrack.isPlaying()) {

    userStartAudio();

    musicTrack.setLoop(true);
    musicTrack.setVolume(musicVolume);
    musicTrack.play();
  }
}


// ============================================================
// MOUSE CLICKS / NAVIGATION
// ============================================================

function mousePressed() {

  startMusic();

  /* // TD path coordinate helper
 if (
   screen === "towerDefense" &&
   keyIsDown(SHIFT)
 ) {
 
   console.log(
     `{ x: ${round(mouseX)}, y: ${round(mouseY)} },`
   );
 
   return;
 }
 */
  // ==========================================================
  // SHAPE SORT
  // ==========================================================


  // SHAPE SORT
  if (screen === "shapeSort") {

    shapeSortMousePressed();

    return;
  }


  // ==========================================================
  // TOWER DEFENSE
  // ==========================================================

  if (screen === "towerDefense") {


    // ========================================
    // GAME OVER
    // ========================================

    if (tdGameOver) {


      // ========================================
      // REVIVE
      // ========================================

      if (
        insideButton(
          350,
          390,
          300,
          55
        )
      ) {

        reviveTowerDefenseYeti();

        return;
      }


      // ========================================
      // TRY AGAIN
      // ========================================

      if (
        insideButton(
          350,
          460,
          300,
          55
        )
      ) {

        resetTowerDefenseGame();

        return;
      }


      // ========================================
      // BACK
      // ========================================

      if (
        insideButton(
          350,
          530,
          300,
          55
        )
      ) {

        screen = "games";

        return;
      }


      return;
    }

    // ========================================
    // VICTORY
    // ========================================

    if (tdVictory) {


      // ========================================
      // CONTINUE INTO ENDLESS MODE
      // ========================================

      if (
        insideButton(
          350,
          430,
          300,
          55
        )
      ) {

        tdVictory = false;

        tdEndlessMode = true;

        tdRound++;

        startTowerDefenseRound();

        createPopup(
          "ENDLESS MODE!"
        );

        return;
      }


      // ========================================
      // PLAY AGAIN
      // ========================================

      if (
        insideButton(
          350,
          500,
          300,
          55
        )
      ) {

        resetTowerDefenseGame();

        return;
      }


      // ========================================
      // BACK TO GAMES
      // ========================================

      if (
        insideButton(
          350,
          570,
          300,
          55
        )
      ) {

        screen = "games";

        return;
      }



      return;
    }


    // ========================================
    // CURRENTLY PAUSED
    // ========================================

    if (tdPaused) {

      // PLAY button in pause menu
      if (
        insideButton(
          430,
          370,
          140,
          50
        )
      ) {

        toggleTowerDefensePause();

        return;
      }


      // Block everything else while paused
      return;
    }


    // ========================================
    // PAUSE BUTTON
    // ========================================

    if (
      insideButton(
        175,
        30,
        130,
        55
      )
    ) {

      toggleTowerDefensePause();

      return;
    }


    // ========================================
    // BACK
    // ========================================

    if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "games";

      return;
    }
  }

  // BUILDING BLOCKS
  if (screen === "building") {

    buildingMousePressed();

    return;
  }


  // ==========================================================
  // TITLE SCREEN
  // ==========================================================

  if (screen === "title") {


    // GAMES
    if (
      insideButton(
        350,
        230,
        300,
        70
      )
    ) {

      screen = "games";
    }


    // SHOP
    else if (
      insideButton(
        350,
        320,
        300,
        70
      )
    ) {

      screen = "shop";
    }


    // SETTINGS
    else if (
      insideButton(
        350,
        410,
        300,
        70
      )
    ) {

      screen = "settings";
    }


    // QUIT
    else if (
      insideButton(
        350,
        500,
        300,
        70
      )
    ) {

      createPopup("Quit clicked");
    }
  }


  // ==========================================================
  // GAMES SCREEN
  // ==========================================================

  else if (screen === "games") {

    // SHAPE SORT
    if (
      insideButton(
        95,
        130,
        220,
        55
      )
    ) {

      resetShapeSortGame();
      screen = "shapeSort";
    }

    // BUILDING BLOCKS
    else if (
      insideButton(
        395,
        130,
        220,
        55
      )
    ) {

      resetBuildingGame();

      screen = "building";
    }

    // PROTECT THE YETI
    else if (
      insideButton(
        700,
        130,
        220,
        55
      )
    ) {

      resetTowerDefenseGame();
      screen = "towerDefense";
    }

    // BACK
    else if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "title";
    }
  }


  // ==========================================================
  // SHOP
  // ==========================================================

  else if (screen === "shop") {

    printMouseCoordinates();

    // NORMAL ICEBOX
    if (
      insideButton(
        175,
        550,
        200,
        55
      )
    ) {

      buyBox(
        "common",
        50
      );
    }


    // EPIC ICEBOX
    else if (
      insideButton(
        388,
        550,
        200,
        55
      )
    ) {

      buyBox(
        "epic",
        200
      );
    }


    // LEGENDARY ICEBOX
    else if (
      insideButton(
        609,
        550,
        200,
        55
      )
    ) {

      buyBox(
        "legendary",
        500
      );
    }


    // WATCH AD
    else if (
      insideButton(
        30,
        620,
        210,
        55
      )
    ) {

      watchAd();
    }


    // CUSTOMIZE YETI
    else if (
      insideButton(
        780,
        620,
        180,
        55
      )
    ) {

      screen = "customize";
    }


    // BACK
    else if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "title";
    }
  }


  // ==========================================================
  // BOX OPENING
  // ==========================================================

  else if (screen === "boxOpening") {


    // CONTINUE
    if (
      boxFinished &&
      insideButton(
        400,
        620,
        200,
        55
      )
    ) {

      screen = "shop";
    }
  }


  // ==========================================================
  // CUSTOMIZE
  // ==========================================================

  else if (screen === "customize") {


    // ========================================
    // CATEGORY BUTTONS
    // ========================================


    // HATS
    if (
      insideButton(
        500,
        140,
        100,
        50
      )
    ) {

      selectedCategory = "hat";
    }


    // FACE
    else if (
      insideButton(
        610,
        140,
        100,
        50
      )
    ) {

      selectedCategory = "face";
    }


    // NECK
    else if (
      insideButton(
        720,
        140,
        100,
        50
      )
    ) {

      selectedCategory = "neck";
    }


    // BODY
    else if (
      insideButton(
        830,
        140,
        100,
        50
      )
    ) {

      selectedCategory = "body";
    }


    // ========================================
    // UNEQUIP
    // ========================================

    else if (
      insideButton(
        500,
        270,
        180,
        50
      )
    ) {

      equippedCosmetics[selectedCategory] =
        "none";
    }


    // ========================================
    // BACK
    // ========================================

    else if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "shop";
    }


    // ========================================
    // COSMETIC BUTTONS
    // ========================================

    else {

      let categoryCosmetics =
        getOwnedCosmeticsByType(
          selectedCategory
        );


      for (
        let i = 0;
        i < categoryCosmetics.length;
        i++
      ) {

        let x = 500;

        let y =
          340 + i * 70;


        if (
          insideButton(
            x,
            y,
            350,
            55
          )
        ) {

          equippedCosmetics[selectedCategory] =
            categoryCosmetics[i].name;

          break;
        }
      }
    }
  }


  // ==========================================================
  // SETTINGS
  // ==========================================================

  else if (screen === "settings") {

    // ========================================
    // WEBCAM BUTTON
    // ========================================

    if (
      insideButton(
        550,
        360,
        240,
        55
      )
    ) {

      if (!webcamEnabled) {

        enableWebcam();

      }

      else {

        disableWebcam();

      }


      return;
    }


    if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "title";
    }
  }


  // ==========================================================
  // BUILDING GAME
  // ==========================================================

  else if (screen === "building") {


    if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "games";
    }
  }

}
