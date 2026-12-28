const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

//Grab HUD elements so that we can update them when stats or nearby ports change
const hudGoldE1 = document.getElementById("hud-gold");
const hudCargoE1 = document.getElementById("hud-cargo");
const hudPortsE1 = document.getElementById("hud-port");

//Configuring the core game
const CANVAS_WIDTH = canvas.width;
const CANVAS_HEIGHT = canvas.height;

//Tracking which Keys are currently being pressed for navigating the ship
const keys = {
    up: false,
    down: false,
    left: false,
    right: false
};

//Player's Ship Object
const player = {
    x: CANVAS_WIDTH / 2,
    y: CANVAS_HEIGHT / 2,
    vx: 0,
    vy: 0,
    angle: -Math.PI / 2,  //Player starts by facing North
    radius: 14,
    acceleration: 360,  //Acceleraton in Pixels per Second Squared - high acceleration magnitude to make the navigation of the ship more fun and interactive and responsive.
    maxSpeed: 180,  //Top Sailing Speed in Pixels per Second
    drag: 2.8,  //Adding an element of water resistance to make the ship's movement feel more natural, allowing the ship to slow down
    turnSpeed: 6.5,  //Makes the hull rotate more smoothly in the direction of steering it
    gold: 100,
    cargoUsed: 0,
    cargoCapacity: 10,
    wakeTimer: 0
};

//Keeping track of the previous HUD text to avoid unnecessarily updating DOM every frame
let lastPortLabel = "";
let lastGoldText = "";
let lastCargoText = "";

//Setting up 4 different islands in the archipelago
const islands = [
    {name: "Port Royal", 
    x: 165,
    y: 150,
    radius: 52,
    harborRadius: 92,
    dockAngle: 0.65,
    greenColor: "#3f8f47",
    sandColor: "#e6c88a",
    accentType: "fort"},

    {name: "Iron Harbour",
    x: 635,
    y: 155,
    radius: 50,
    harborRadius: 90,
    dockAngle: 2.45,
    greenColor: "#387842",
    sandColor: "#d9bc82",
    accentType: "volcano"},

    {name: "Spice Atoll",
    x: 175,
    y: 450,
    radius: 48,
    harborRadius: 88,
    dockAngle: -0.65,
    greenColor: "#4ca64c",
    sandColor: "#ebd292",
    accentType: "palms"},
    
    {name: "Skull Cove"
    x: 624,
    y: 445,
    radius: 50,
    harborRadius: 90,
    dockAngle: -2.45,
    greenColor: "#dfd0a8",
    sandColor: "#2c663b",
    accentType: "pirate"},
]

//Adding Subtle Water Ripples that drift slowly across the ocean to make it look realistic
