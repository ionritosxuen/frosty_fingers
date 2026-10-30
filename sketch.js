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

//let dragonWingsImage;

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
let ownedCosmetics = [ "Red Beanie", "Golden Crown", "Superhero Cape", "Dragon Wings", "Blue Scarf", "Viking Helmet", "Wizard Hat", "sunglasses", "Ice Crown" ];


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
    offsetY: 40,
  },

  {
    name: "Blue Scarf",
    rarity: "common",
    type: "neck",
    sprite: null,

    frameWidth: 32,
    frameHeight: 32,

    offsetX: 0,
    offsetY: 0,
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
    offsetY: 40,
  },

  {
    name: "Wizard Hat",
    rarity: "epic",
    type: "hat",
    sprite: null,

    frameWidth: 32,
    frameHeight: 64,

    offsetX: 0,
    offsetY: -128,
  },

  {
    name: "Superhero Cape",
    rarity: "epic",
    type: "body",
    sprite: null,

    frameWidth: 32,
    frameHeight: 32,

    offsetX: 0,
    offsetY: 0,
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
    offsetY: -128,
  },

  {
    name: "Ice Crown",
    rarity: "legendary",
    type: "hat",
    sprite: null,

    frameWidth: 32,
    frameHeight: 64,

    offsetX: 0,
    offsetY: 0,
  },

  {
    name: "Dragon Wings",
    rarity: "legendary",
    type: "body",
    sprite: null,

    frameWidth: 64,
    frameHeight: 32,

    offsetX: -128,
    offsetY: 0,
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

// ============================================================
// PRELOAD
// ============================================================

function preload() {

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

  // Load the Sunglasses image
  sunglassesImage = loadImage(
    "assets/cosmetics/sunglasses.png"
  );

  // Load the Viking Helmet image
  vikingHelmetImage = loadImage(
    "assets/cosmetics/viking_helmet.png"
  );

  // Load the Wizard Hat image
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


//connect images to cosmetics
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

  let canvas = createCanvas(1000, 700);

  // Keep pixel art sharp when enlarged
  noSmooth();

  // Prevent browser from blurring the canvas
  canvas.elt.style.imageRendering = "pixelated";
}

// ============================================================
// DRAW
// ============================================================

function draw() {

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

  background("#BCE9FF");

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


function drawEquippedCosmetic(name, x, y) {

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

  let scale = 8;


  // ========================================
  // ANIMATION FRAME
  // ========================================

  // Vertical spritesheets
  let sx = 0;

  let sy =
    currentYetiFrame * frameHeight;


  // ========================================
  // SIZE ON SCREEN
  // ========================================

  let renderWidth =
    frameWidth * scale;

  let renderHeight =
    frameHeight * scale;


  // ========================================
  // POSITION
  // ========================================

  let drawX =
    x + cosmetic.offsetX;

  let drawY =
    y + cosmetic.offsetY;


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

    frameWidth,
    frameHeight
  );
}

// ============================================================
// DRAW YETI
// ============================================================

function drawYeti(x, y) {

  // Size of ONE animation frame
  let spriteWidth = 32;
  let spriteHeight = 32;

  // 32 pixels × 8 = 256 pixels on screen
  let spriteScale = 8;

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
  y
);

drawEquippedCosmetic(
  equippedCosmetics.neck,
  x,
  y
);

drawEquippedCosmetic(
  equippedCosmetics.face,
  x,
  y
);

drawEquippedCosmetic(
  equippedCosmetics.hat,
  x,
  y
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
    "Sound + FX",
    300,
    320
  );


  text(
    "Webcam",
    300,
    390
  );


  drawBackButton();
}


// ============================================================
// SHAPE SORT GAME
// ============================================================

function shapeSortScreen() {

  background("#BCE9FF");

  drawTitle("SHAPE SORT");


  fill("black");

  textAlign(CENTER, CENTER);

  textSize(25);


  text(
    "Shape sorting game goes here",
    width / 2,
    350
  );


  drawBackButton();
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

function towerDefenseScreen() {

  background("#BCE9FF");

  drawTitle("PROTECT THE YETI!");


  fill("black");

  textAlign(CENTER, CENTER);

  textSize(25);


  text(
    "Tower defense game goes here",
    width / 2,
    350
  );


  drawBackButton();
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


// ============================================================
// MOUSE CLICKS / NAVIGATION
// ============================================================

function mousePressed() {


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