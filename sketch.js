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

// Popup message variables
let popupMessage = "";
let popupStartTime = 0;
let popupDuration = 2000;
let showPopup = false;

// -------------------------
// PLAYER DATA
// -------------------------

// Starting gems for testing
let gems = 500;

// Cosmetics the player owns
let ownedCosmetics = [ "Red Beanie", "Golden Crown", "Superhero Cape", "Dragon Wings", "Blue Scarf", "Viking Helmet", "Wizard Hat", "Sunglasses", "Ice Crown" ];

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
    offsetY: 0,
    
    frameWidth: 32,
    frameHeight: 32,

    offsetX: 0,
    offsetY: 0,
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

// ============================================================
// TOWER DEFENSE
// ============================================================

let tdEnemies = [];
let tdInitialized = false;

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

// ============================================================
// SHAPE SORT
// ============================================================

let shapeSortShapes = [];
let shapeSortDragging = null;
let shapeSortWarningBox = null;
let shapeSortWarningStart = 0;
let shapeSortConfetti = [];
let shapeSortCompleted = false;
let shapeSortRewardGiven = false;
let shapeSortInitialized = false;

let confettiColor = [
  "#FF595E",
  "#FFCA3A",
  "#8AC926",
  "#1982C4",
  "#6A4C93"
];

const shapeSortBoxes = [
  { x: 100, y: 500, w: 260, h: 150, color: "#E63946", label: "RED" },
  { x: 385, y: 500, w: 260, h: 150, color: "#1982C4", label: "BLUE" },
  { x: 670, y: 500, w: 260, h: 150, color: "#2A9D55", label: "GREEN" }
];

class Confetti {
  constructor(_x, _y, _s) {
    this.x = _x;
    this.y = _y;
    this.speed = _s;
    this.time = random(0, 100);
    this.color = random(confettiColor);
    this.amp = random(2, 30);
    this.phase = random(0.5, 2);
    this.size = random(width / 25, height / 50);
    this.form = round(random(0, 1));
  }

  confettiDisplay() {
    fill(this.color);
    noStroke();
    push();
    translate(this.x, this.y);
    translate(
      this.amp * sin(this.time * this.phase),
      this.speed * cos(2 * this.time * this.phase)
    );
    rotate(this.time);
    rectMode(CENTER);
    scale(
      cos(this.time / 4),
      sin(this.time / 4)
    );

    if (this.form === 0) {
      rect(
        0,
        0,
        this.size,
        this.size / 2
      );
    } else {
      ellipse(
        0,
        0,
        this.size
      );
    }

    pop();

    this.time = this.time + 0.1;
    this.speed += 1 / 200;
    this.y += this.speed;
  }
}

function mouseDragged() {

  if (screen === "shapeSort") {
    shapeSortMouseDragged();
  }
}

function mouseReleased() {

  if (screen === "shapeSort") {
    shapeSortMouseReleased();
  }
}

// ============================================================
// PRELOAD
// ============================================================

function preload() {

  musicTrack = loadSound(
   "assets/audio/background_music.mp3"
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

  // cosmetics
  // Load the Dragon Wings image
  dragonWingsImage = loadImage(
    "assets/cosmetics/dragon_wings.png"
  );

  // Load the Red Beanie image
  redBeanieImage = loadImage(
    "assets/cosmetics/red_beanie.png"
  );

  // Load the Blue Scarf image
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

  // Load the Ice Crown image
  iceCrownImage = loadImage(
    "assets/cosmetics/ice_crown.png"
  );
<<<<<<< HEAD
=======

>>>>>>> origin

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

  background("#BCE9FF");

  drawTitle("GAMES");


  drawButton(
    "SHAPE SORT",
    350,
    200,
    300,
    70
  );


  drawButton(
    "BUILDING BLOCKS",
    350,
    300,
    300,
    70
  );


  drawButton(
    "PROTECT THE YETI",
    350,
    400,
    300,
    70
  );


  drawBackButton();
}


// ============================================================
// SHOP
// ============================================================

function shopScreen() {

  background("#BCE9FF");

  drawTitle("SHOP");


  // -------------------------
  // GEM COUNTER
  // -------------------------

  fill("black");

  textAlign(RIGHT, CENTER);

  textSize(25);

  text(
    "GEMS: " + gems,
    950,
    60
  );


  // -------------------------
  // ICEBOXES
  // -------------------------

  drawButton(
    "NORMAL ICEBOX - 50 GEMS",
    300,
    170,
    400,
    70
  );


  drawButton(
    "EPIC ICEBOX - 200 GEMS",
    300,
    270,
    400,
    70
  );


  drawButton(
    "LEGENDARY ICEBOX - 500 GEMS",
    300,
    370,
    400,
    70
  );


  // -------------------------
  // WATCH AD
  // -------------------------

  drawButton(
    "WATCH AD - GET 5 GEMS",
    300,
    490,
    400,
    60
  );


  // -------------------------
  // CUSTOMIZE YETI
  // -------------------------

  drawButton(
    "CUSTOMIZE YETI",
    750,
    600,
    210,
    60
  );


  drawBackButton();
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


function drawEquippedCosmetic(name, x, y, spriteScale) {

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

  // ========================================
  // COSMETIC FRAME INFORMATION
  // ========================================

  let frameWidth = cosmetic.frameWidth;
  let frameHeight = cosmetic.frameHeight;

  // ========================================
  // ANIMATION FRAME
  // ========================================

  let sx = 0;
  let sy = currentYetiFrame * frameHeight;

<<<<<<< HEAD
  imageMode(CENTER);
  image(
    cosmetic.sprite,
    drawX,
    drawY,
    renderWidth,
    renderHeight,
    sx,
    sy,
=======
  // ========================================
  // SIZE ON SCREEN
  // ========================================

  let renderWidth = frameWidth * spriteScale;
  let renderHeight = frameHeight * spriteScale;

  // ========================================
  // POSITION
  // ========================================

  // Scale offsets relative to the original scale of 8
  let drawX =
    x + (cosmetic.offsetX / 8) * spriteScale;

  let drawY =
    y + (cosmetic.offsetY / 8) * spriteScale;

  // ========================================
  // DRAW COSMETIC
  // ========================================

  imageMode(CENTER);

  image(
    cosmetic.sprite,

    drawX,
    drawY,

    renderWidth,
    renderHeight,

    sx,
    sy,

>>>>>>> origin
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
  x,
  y,
  spriteScale
);

drawEquippedCosmetic(
  equippedCosmetics.neck,
  x,
  y,
  spriteScale
);

drawEquippedCosmetic(
  equippedCosmetics.face,
  x,
  y,
  spriteScale
);

drawEquippedCosmetic(
  equippedCosmetics.hat,
  x,
  y,
  spriteScale
);

}

// ============================================================
// SETTINGS
// ============================================================

function settingsScreen() {

  background("#BCE9FF");

  drawTitle("SETTINGS");


  fill("black");

  textAlign(LEFT, CENTER);

  textSize(25);


  text(
    "Music",
    300,
    250
  );

  text(
    `${Math.round(musicVolume * 100)}%`,
    825,
    250
  );

  text(
    "Sound + FX",
    300,
    320
  );

  text(
    `${Math.round(effectsVolume * 100)}%`,
    825,
    320
  );

  text(
    "Webcam",
    300,
    390
  );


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

    positionSliderAtCanvasCoordinate(musicSlider, 480, 250, 300);
    positionSliderAtCanvasCoordinate(effectsSlider, 480, 320, 300);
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


// ============================================================
// SHAPE SORT GAME
// ============================================================

function shapeSortScreen() {

  background("#BCE9FF");

  drawTitle("SHAPE SORT");

  drawShapeSortBoxes();
  drawShapeSortShapes();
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

  let shapeTypes = [
    { type: "circle", colorType: "red", color: "#E63946" },
    { type: "square", colorType: "blue", color: "#1982C4" },
    { type: "triangle", colorType: "green", color: "#2A9D55" }
  ];

  for (let shapeType of shapeTypes) {
    for (let i = 0; i < 5; i++) {
      let position = findShapeSortSpawnPosition();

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
    }
  }

  shapeSortInitialized = true;
}

function findShapeSortSpawnPosition() {

  for (let attempt = 0; attempt < 100; attempt++) {
    let position = {
      x: random(170, 830),
      y: random(145, 430)
    };

    let tooClose = false;

    for (let shape of shapeSortShapes) {
      if (dist(position.x, position.y, shape.x, shape.y) < 70) {
        tooClose = true;
        break;
      }
    }

    if (!tooClose) {
      return position;
    }
  }

  return {
    x: random(170, 830),
    y: random(145, 430)
  };
}

function drawShapeSortBoxes() {

  for (let box of shapeSortBoxes) {
    push();
    rectMode(CORNER);
    noFill();
    stroke(box.color);
    strokeWeight(6);
    rect(box.x, box.y, box.w, box.h, 25);

    noStroke();
    fill(box.color);
    textAlign(CENTER, CENTER);
    textSize(25);
    text(box.label, box.x + box.w / 2, box.y - 22);
    pop();
  }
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
  fill(shape.color);

  if (shape.type === "circle") {
    ellipse(0, 0, 40, 40);
  } else if (shape.type === "square") {
    rectMode(CENTER);
    rect(0, 0, 40, 40, 4);
  } else {
    triangle(0, -20, -20, 22, 20, 22);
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



  if (shapeSortCompleted) {
    if (insideButton(350, 600, 300, 55)) {
      screen = "games";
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

  if (shape.type === "circle") {
    return dist(x, y, shape.x, shape.y) < 34;
  }

  return (
    x > shape.x - 34 &&
    x < shape.x + 34 &&
    y > shape.y - 34 &&
    y < shape.y + 34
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

  let positions = [
    { x: 55,  y: 45 },  // 1
    { x: 115, y: 45 },  // 2
    { x: 175, y: 45 },  // 3
    { x: 85,  y: 95 },  // 4
    { x: 145, y: 95 }   // 5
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
    millis() - shapeSortWarningStart > 1200
  ) {
    return;
  }

  push();
  fill("#D62828");
  stroke("white");
  strokeWeight(3);
  textAlign(CENTER, CENTER);
  textSize(42);
  text("!", shapeSortWarningBox.x + shapeSortWarningBox.w / 2,
    shapeSortWarningBox.y - 58);
  pop();
}

function createShapeSortConfetti(box) {

  for (let i = 0; i < 20; i++) {
    shapeSortConfetti.push(
      new Confetti(
        box.x + box.w / 2 + random(-40, 40),
        box.y + 20,
        random(-3, -1)
      )
    );
  }
}

function drawShapeSortConfetti() {

  for (let i = shapeSortConfetti.length - 1; i >= 0; i--) {
    let confetti = shapeSortConfetti[i];
    confetti.confettiDisplay();

    if (confetti.y > height + 80) {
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
      gems += 50;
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
  push();
  fill(255, 255, 255, 220);
  noStroke();
  rectMode(CORNER);
  rect(230, 160, 540, 300, 25);

  fill("#17324D");
  textAlign(CENTER, CENTER);
  textSize(58);
  text("YOU DID IT!", width / 2, 250);
  textSize(34);
  text("+50 GEMS", width / 2, 330);
  pop();

  drawButton("BACK TO GAMES", 350, 600, 300, 55);
}


// ============================================================
// BUILDING GAME
// ============================================================

function buildingScreen() {

  background("#BCE9FF");

  drawTitle("BUILDING BLOCKS");


  fill("black");

  textAlign(CENTER, CENTER);

  textSize(25);


  text(
    "Building game goes here",
    width / 2,
    350
  );


  drawBackButton();
}


// ============================================================
// TOWER DEFENSE GAME
// ============================================================

class TDTowerEnemy {

  constructor(path) {

    this.path = path;

    // Start at first point on path
    this.pathPoint = 0;

    this.x = path[0].x;
    this.y = path[0].y;

    // Movement speed
    this.speed = 2;

    // Temporary enemy size
    this.size = 40;

    // Has enemy reached the Yeti?
    this.reachedYeti = false;
  }


  // ========================================
  // MOVE ENEMY
  // ========================================

  move() {

    // Get the next point enemy is moving toward
    let target = this.path[this.pathPoint + 1];


    // No more points = reached Yeti
    if (target === undefined) {

      this.reachedYeti = true;

      return;
    }


    // Direction toward next point
    let dx = target.x - this.x;
    let dy = target.y - this.y;


    // Distance to next point
    let distance = dist(
      this.x,
      this.y,
      target.x,
      target.y
    );


    // If enemy reached this path point
    if (distance < this.speed) {

      this.x = target.x;
      this.y = target.y;

      this.pathPoint++;
    }

    else {

      // Normalize direction
      this.x += (dx / distance) * this.speed;
      this.y += (dy / distance) * this.speed;
    }
  }


  // ========================================
  // DRAW ENEMY
  // ========================================

  display() {

    push();

    // Temporary enemy
    fill("#E63946");

    stroke("white");
    strokeWeight(3);

    rectMode(CENTER);

    rect(
      this.x,
      this.y,
      this.size,
      this.size,
      8
    );


    // Temporary face
    fill("white");
    noStroke();

    circle(
      this.x - 8,
      this.y - 5,
      6
    );

    circle(
      this.x + 8,
      this.y - 5,
      6
    );

    pop();
  }
}

// ============================================================
// TOWER DEFENSE PATHS
// ============================================================


// -------------------------
// BOTTOM PATH
// -------------------------

const tdBottomPath = [

  {
    x: 500,
    y: 720
  },

  {
    x: 500,
    y: 500
  },

  {
    x: 500,
    y: 300
  },

  {
    x: 500,
    y: 230
  }

];


// -------------------------
// LEFT PATH
// -------------------------

const tdLeftPath = [

  {
    x: -30,
    y: 500
  },

  {
    x: 300,
    y: 500
  },

  {
    x: 500,
    y: 300
  },

  {
    x: 500,
    y: 230
  }

];


// -------------------------
// RIGHT PATH
// -------------------------

const tdRightPath = [

  {
    x: 1030,
    y: 500
  },

  {
    x: 700,
    y: 500
  },

  {
    x: 500,
    y: 300
  },

  {
    x: 500,
    y: 230
  }

];

function resetTowerDefenseGame() {

  tdEnemies = [];

  tdRound = 1;

  tdEnemiesToSpawn = 0;
  tdEnemiesSpawned = 0;

  tdWaveActive = false;

  tdLastSpawnTime = 0;
  tdNextRoundTime = 0;

  tdInitialized = true;


  // Start first round
  startTowerDefenseRound();
}

function startTowerDefenseRound() {

  // Number of enemies increases each round
  tdEnemiesToSpawn =
    3 + tdRound * 2;


  tdEnemiesSpawned = 0;

  tdWaveActive = true;

  tdLastSpawnTime = millis();


  createPopup(
    "Round " + tdRound + "!"
  );
}

function getTowerDefenseOpenPaths() {

  let paths = [];


  // Bottom is always open
  paths.push(tdBottomPath);


  // Left opens Round 2
  if (tdRound >= 2) {

    paths.push(tdLeftPath);
  }


  // Right opens Round 3
  if (tdRound >= 3) {

    paths.push(tdRightPath);
  }


  return paths;
}

function spawnTowerDefenseEnemy() {

  let openPaths =
    getTowerDefenseOpenPaths();


  // Pick a random currently open lane
  let chosenPath =
    random(openPaths);


  // Create enemy
  tdEnemies.push(
    new TDTowerEnemy(chosenPath)
  );


  tdEnemiesSpawned++;
}

function updateTowerDefenseWave() {


  // ========================================
  // CURRENT WAVE
  // ========================================

  if (tdWaveActive) {


    // Are there still enemies that need spawning?
    if (
      tdEnemiesSpawned <
      tdEnemiesToSpawn
    ) {


      // Has enough time passed?
      if (
        millis() - tdLastSpawnTime
        >= tdSpawnDelay
      ) {

        spawnTowerDefenseEnemy();

        tdLastSpawnTime =
          millis();
      }
    }


    // ========================================
    // CHECK IF ROUND IS OVER
    // ========================================

    else if (
      tdEnemies.length === 0
    ) {

      tdWaveActive = false;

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

  background("#BCE9FF");


  // ========================================
  // CAVE / YETI HOME
  // ========================================

  fill("#A9A9A9");
  stroke("#555555");
  strokeWeight(5);

  rect(
    400,
    20,
    200,
    130,
    30
  );


  // Cave entrance
  fill("#333333");

  arc(
    500,
    150,
    110,
    130,
    PI,
    TWO_PI
  );


  // ========================================
  // PATHS
  // ========================================

  drawTowerDefensePaths();


  // ========================================
  // WAVE SYSTEM
  // ========================================

  updateTowerDefenseWave();


  // ========================================
  // ENEMIES
  // ========================================

  updateTowerDefenseEnemies();


  // ========================================
  // YETI
  // ========================================

  drawYeti(
    500,
    190,
    3
  );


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
  // BACK BUTTON
  // ========================================

  drawBackButton();
}

function updateTowerDefenseEnemies() {

  // Go backwards because enemies may be removed
  for (let i = tdEnemies.length - 1; i >= 0; i--) {

    let enemy = tdEnemies[i];

    enemy.move();

    enemy.display();


    // Enemy reached Yeti
    if (enemy.reachedYeti) {

      tdEnemies.splice(i, 1);

      createPopup("The Yeti was hit!");
    }
  }
}

function drawTowerDefensePaths() {

  // ========================================
  // PATH SETTINGS
  // ========================================

  stroke("#D9C29C");
  strokeWeight(80);

  noFill();


  // ========================================
  // BOTTOM PATH
  // ========================================

  line(
    500,
    700,
    500,
    300
  );


  // ========================================
  // LEFT PATH
  // ========================================

  line(
    0,
    500,
    300,
    500
  );

  line(
    300,
    500,
    500,
    300
  );


  // ========================================
  // RIGHT PATH
  // ========================================

  line(
    1000,
    500,
    700,
    500
  );

  line(
    700,
    500,
    500,
    300
  );


  // ========================================
  // FINAL PATH TO YETI
  // ========================================

  line(
    500,
    300,
    500,
    230
  );


  noStroke();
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

  gems += 5;

  createPopup("+5 Gems!");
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

    // Remove popup after 2 seconds
    if (millis() - popupStartTime > popupDuration) {

      showPopup = false;
      return;
    }


    // Popup box
    fill("white");
    stroke("#4A90C2");
    strokeWeight(4);

    rect(
      width / 2 - 200,
      110,
      400,
      70,
      15
    );


    // Popup text
    noStroke();
    fill("black");

    textAlign(CENTER, CENTER);
    textSize(20);

    text(
      popupMessage,
      width / 2,
      145
    );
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


  // Hover effect
  if (hovering) {

    fill("#DFF5FF");
  }

  else {

    fill("white");
  }


  stroke("#4A90C2");

  strokeWeight(4);


  rect(
    x,
    y,
    w,
    h,
    20
  );


  noStroke();


  fill("black");

  textAlign(CENTER, CENTER);

  textSize(25);


  text(
    label,
    x + w / 2,
    y + h / 2
  );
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

a
// ============================================================
// MOUSE CLICKS / NAVIGATION
// ============================================================

function mousePressed() {

    startMusic();

  if (screen === "shapeSort") {
    shapeSortMousePressed();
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

      console.log("Quit clicked");
    }
  }


  // ==========================================================
  // GAMES SCREEN
  // ==========================================================

  else if (screen === "games") {


    // SHAPE SORT
    if (
      insideButton(
        350,
        200,
        300,
        70
      )
    ) {

      resetShapeSortGame();
      screen = "shapeSort";
    }


    // BUILDING BLOCKS
    else if (
      insideButton(
        350,
        300,
        300,
        70
      )
    ) {

      screen = "building";
    }


    // PROTECT THE YETI
    else if (
      insideButton(
        350,
        400,
        300,
        70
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


    // NORMAL ICEBOX
    if (
      insideButton(
        300,
        170,
        400,
        70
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
        300,
        270,
        400,
        70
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
        300,
        370,
        400,
        70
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
        300,
        490,
        400,
        60
      )
    ) {

      watchAd();
    }


    // CUSTOMIZE YETI
    else if (
      insideButton(
        750,
        600,
        210,
        60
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
  // BOX OPENING SCREEN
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
  // CUSTOMIZE SCREEN
  // ==========================================================

else if (screen === "customize") {


  // ========================================
  // CATEGORY BUTTONS
  // ========================================

  // HATS
  if (insideButton(500, 140, 100, 50)) {

    selectedCategory = "hat";
  }


  // FACE
  else if (insideButton(610, 140, 100, 50)) {

    selectedCategory = "face";
  }


  // NECK
  else if (insideButton(720, 140, 100, 50)) {

    selectedCategory = "neck";
  }


  // BODY
  else if (insideButton(830, 140, 100, 50)) {

    selectedCategory = "body";
  }


  // ========================================
  // UNEQUIP
  // ========================================

  else if (insideButton(500, 270, 180, 50)) {

    equippedCosmetics[selectedCategory] = "none";
  }


  // ========================================
  // COSMETIC BUTTONS
  // ========================================

  else {

    let categoryCosmetics =
      getOwnedCosmeticsByType(selectedCategory);


    for (
      let i = 0;
      i < categoryCosmetics.length;
      i++
    ) {

      let x = 500;

      let y = 340 + i * 70;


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
      }
    }


    // ========================================
    // BACK BUTTON
    // ========================================

    if (
      insideButton(
        30,
        30,
        130,
        55
      )
    ) {

      screen = "shop";
    }
  }
}


  // ==========================================================
  // SETTINGS
  // ==========================================================

  else if (screen === "settings") {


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
  // INDIVIDUAL GAMES
  // ==========================================================

  else if (
    screen === "shapeSort" ||
    screen === "building" ||
    screen === "towerDefense"
  ) {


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