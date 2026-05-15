
var wordTime = 100; // Time words are in the same position (in frames)
var CHAINDETAILS = {
	text:" World of Words",
	textR:0,
	textG:0,
	textB:0,
	textsize:50,
	textspacing:1
};

var words = ["Words", "Limits", "Creative", "Emotional", "Machines", "Desire", "Language", "World", "Imagination"];
var randomWord = "";
var collectedWords = "";

var x = [];
var y = [];
var segLength = 30;
var numSegs = 10;
var pos_x = 100;
var pos_y = 100;
var borrador_w = 100;
var borrador_h = 100;

let myFont;
function preload() {
  myFont = loadFont('font1.ttf');
}


function setup(){
  var canvas = createCanvas(windowWidth, windowHeight);
  pos_x = width/2;
  pos_y = height/2;

  textFont(myFont);
  canvas.parent("canvasParent");
  strokeWeight(2);
  textAlign(CENTER,CENTER);
  reload();
}

function draw(){
   background("#B5446E"); //fill("#B5446E");
  rectMode(CENTER);
  fill("#BADEFC");
  borrador = circle(pos_x, pos_y, borrador_w, );
  fill("#0AFFED");
 textSize(36);
  dragSegment(0, mouseX, mouseY);
  for(var i=0; i < CHAINDETAILS.text.length-1; i++) {
    dragSegment(i+1, x[i], y[i]);
  }
  fill("#525252");
  
  
  // Check if chain is passing through green rectangle
if (pos_x + borrador_w/2 > x[0] && pos_x < x[0] + textWidth(CHAINDETAILS.text) && pos_y + borrador_h/2 > y[0] && pos_y < y[0] + CHAINDETAILS.textsize) {
  // Remove a word from the end of the chain
  if (CHAINDETAILS.text.length > 1) {
    CHAINDETAILS.text = CHAINDETAILS.text.slice(0, -1);
  }
}
  
  
 if (frameCount % 180 == 0 ) { // if the frameCount is divisible by 60, then a second has passed. it will stop at 0
    //pos_x = random(width);
   //pos_y = random(height);
  }
  
  
  text(randomWord, textX, textY);
  
  if (dist(mouseX, mouseY, textX, textY) < 50) {
    collectedWords += " " + randomWord;
    randomWord = "";
    reload();
  }
}

function dragSegment(i, xin, yin){
  var dx = xin - x[i];
  var dy = yin - y[i];
  var angle = atan2(dy,dx);
	
  var thisLetter = CHAINDETAILS.text[i];
  var prevLetter = CHAINDETAILS.text[i-1];
  if(! prevLetter) {
    prevLetter = " ";
  }
  var w = (
    textWidth(thisLetter)
    +
    textWidth(prevLetter)
    ) * (CHAINDETAILS.textspacing / 2);
  x[i] = xin - cos(angle) * w;
  y[i] = yin - sin(angle) * w;
  segment(CHAINDETAILS.text[i],w,x[i],y[i],angle);
}

function segment(c,w,x,y,a){
  push();
  translate(x, y);
  rotate(a+PI);
  text(c,0,0);
  pop();
}

function reload(){
  CHAINDETAILS.text += collectedWords;
  collectedWords = "";
  stroke(CHAINDETAILS.textR,CHAINDETAILS.textG,CHAINDETAILS.textB);
  fill(CHAINDETAILS.textR,CHAINDETAILS.textG,CHAINDETAILS.textB);
  for(var i=0; i < CHAINDETAILS.text.length; i++) {
    x.push(width/2);
    y.push(height/2);
  }
  randomWord = random(words);
  textSize(CHAINDETAILS.textsize);
  
  
  textX = random(width);
  textY = random(height);
    
}

function mouseMoved() {
  if (dist(mouseX, mouseY, textX, textY) < 50) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

