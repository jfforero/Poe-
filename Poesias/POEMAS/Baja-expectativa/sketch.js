let speechRec;
let words = [];
let texto_size;

let myFont;
function preload() {
  myFont = loadFont('font3.ttf');
}


  function setup() {
  let cnv = createCanvas(windowWidth*0.9, windowHeight*0.9);
  cnv.parent("canvasContainer");
  background(200);
  //textSize(texto_size);
    textFont(myFont);

  // Create a Speech Recognition object with callback
  speechRec = new p5.SpeechRec('en-US', gotSpeech);
  // "Continuous recognition" (as opposed to one time only)
  let continuous = true;
  // If you want to try partial recognition (faster, less accurate)
  let interimResults = false;
  // This must come after setting the properties
  speechRec.start(continuous, interimResults);
}

function draw() {
  
    
  background(200);
  
  for (let i = 0; i < words.length; i++) {
    words[i].move();
    words[i].display();
  }
}

// Speech recognized event
function gotSpeech() {
  // Something is there
  // Get it as a string, you can also get JSON with more info
  console.log(speechRec);
  if (speechRec.resultValue) {
    let newWords = speechRec.resultString.split(" ");
    for (let i = 0; i < newWords.length; i++) {
      let word = new Word(newWords[i]);
      texto_size = random(70, 100);
      textSize(120);
      words.push(word);     
    }
  }
}

// Word class
class Word {
  constructor(word) {
    this.word = word;
    this.x = random(width- width/10);
    this.y = 0;
    this.speed = random(0, 20);
  }

  move() {
    this.y += this.speed/10;
  }

  display() {
    text(this.word, this.x-50, this.y);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}


