let myFont;
function preload() {
  myFont = loadFont('font1.ttf');
}




function setup() {
  textFont(myFont);
  textSize(36);
  let cnv = createCanvas(windowWidth*0.75, windowHeight*0.95);
  cnv.parent("canvasContainer");
  background(200);

  // Create a Speech Recognition object with callback
  speechRec = new p5.SpeechRec('en-US', gotSpeech);
  // "Continuous recognition" (as opposed to one time only)
  let continuous = true;
  // If you want to try partial recognition (faster, less accurate)
  let interimResults = false;
  // This must come after setting the properties
  speechRec.start(continuous, interimResults);
}

let contador =0;
let posix = 0;

function draw() {
  background(200);
  if (speechRec.resultValue) {
    let words = speechRec.resultString.split(" ");
    let y = height/5;
     //contador += 1;
   // if(contador==100)
    for (let i = 0; i < words.length; i++) {
      text(words[i], posix, y);
      y += 70 ;
    }
  }
}

// Speech recognized event
function gotSpeech() {
  // Something is there
  // Get it as a string, you can also get JSON with more info
  console.log(speechRec);
  if (speechRec.resultValue) {
    redraw();
    posix = random(width/3, width/3);
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
