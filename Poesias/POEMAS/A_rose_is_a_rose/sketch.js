let mi_text;
let sentences;
let currentSentence;
let letterIndex = 0;
let timer = 0;
let prox_sente = 0;
let lastX = 0;
let lastY = 0;
let font;

function preload() {
  font = loadFont('Rose.otf');
}

function setup() {
createCanvas(windowWidth, windowHeight);
  textFont(font);
  mi_text = "A rose is a rose is a rose";
  sentences = mi_text.split(". ");
  currentSentence = sentences[0];
}

function draw() {
  background(135, 106, 235);
  fill(255, 192, 203);
  textSize(128);
  textAlign(CENTER, CENTER);
  text(currentSentence.substring(0, letterIndex), width / 2, height / 2);
  timer += abs(mouseX - lastX) + abs(mouseY - lastY);
  if (timer > 5) {
    letterIndex++;
    timer = 0;
  }
  if (letterIndex > currentSentence.length) {
    letterIndex = 0;
    prox_sente = (prox_sente + 1) % sentences.length;
    currentSentence = sentences[prox_sente];
  }
  lastX = mouseX;
  lastY = mouseY;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}