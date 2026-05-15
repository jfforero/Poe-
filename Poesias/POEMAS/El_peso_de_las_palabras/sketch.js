let textString = "cada palabra cae por su propio peso";
let textWords;
let index = 0;
let x = 50;
let y = 50;
let triggered = false;
let trail = [];
let gravity = 0.5;
let font;

function preload() {
  font = loadFont('font1.ttf');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textWords = textString.split(" ");
  textFont(font);
}


function draw() {
  background("#2f3e46");
  for (let i = 0; i < trail.length; i++) {
    fill(221,216,196, i/trail.length * 255);
    //fill("#9c89b8")
    text(trail[i].word, trail[i].x, trail[i].y);
    trail[i].y += trail[i].vy;
    trail[i].vy += gravity;
  }
  if (index < textWords.length) {
    if(triggered) {
      textSize(64);
      
      x = random(width);
      y = random(height);
      text(textWords[index], x, y);
      trail.push({word:textWords[index], x:x, y:y, vy:random(-5,5)});
    }
  } else {
    index = 0;
    x = 50;
    y = 50;
    trail = [];
  }
}

function mousePressed() {
  if (index < textWords.length) {
    triggered = true;
    setTimeout(() => {
      triggered = false;
      index++;
    }, 1000);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
