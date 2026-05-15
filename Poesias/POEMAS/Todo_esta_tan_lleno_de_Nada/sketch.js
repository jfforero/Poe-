let input_text;
let words;
let newPhrases = [];
let phrases = [];
let speech;
let playing = false;
let x_dim;
let y_dim;
let x_center;
let y_center;


function windowResized() {
  x_dim = windowWidth*0.795;
  y_dim = windowHeight*0.75;
  resizeCanvas(x_dim, y_dim);
}


function setup() {
  x_dim = windowWidth*0.75;
  y_dim = windowHeight*0.75;
  createCanvas(x_dim, y_dim);
  fill("#4a4e69");
  noStroke();
  textSize(16);
  
  let clearButton = createButton("Clear");
  clearButton.mousePressed(clearCanvas);
  clearButton.size (60, 25);
  clearButton.position(10,10);
  
  let startButton = createButton("Start");
  startButton.mousePressed(startSpeech);
  startButton.size (60, 25);
  startButton.position(75,10 );

  
  let stopButton = createButton("Stop");
  stopButton.mousePressed(stopSpeech);
  stopButton.size (60, 25);
  stopButton.position(140,10);
  
  input_text = createInput("Todo está tan lleno de nada");
  input_text.changed(processWords);
  input_text.size (200, 19);
  input_text.position(210,10);
  
  processWords();
  startSpeech();

  function processWords() {
    words = input_text.value().split(' ');
    newPhrases = [];

    for (let i = 0; i < words.length; i++) {
      let phrase = words[i];
      for (let j = i + 1; j < words.length; j++) {
        phrase += ' ' + words[j];
        newPhrases.push(phrase);
      }
    }

    speech = new p5.Speech();
  }

  function startSpeech() {
    playing = true;
  }

  function stopSpeech() {
    playing = false;
    speech.stop();
  }

  function clearCanvas() {
    phrases = [];
  }
}
/*
function draw() {
  background("#f2e9e4"); 
  for (let i = phrases.length - 1; i >= 0; i--) {
    let mouse = createVector(mouseX, mouseY);
    let direction = p5.Vector.sub(phrases[i].pos, mouse);
    let d = direction.mag();
    direction.normalize();
    d = constrain(d, 0, 50);
    let strength = (50 - d) * 0.01;
    direction.mult(strength);
    phrases[i].applyForce(direction);
    phrases[i].move();
    phrases[i].display();

    if (phrases[i].isOutOfCanvas()) {
      phrases.splice(i, 1);
    }
  }

  if (playing) {
    setTimeout(function () {
      let randomPhrase = newPhrases[floor(random(newPhrases.length))];
      speech.speak(randomPhrase);
      let p = new Phrase(randomPhrase);
      phrases.push(p);
    }, 5000);
  }
}

*/

class Phrase {
  constructor(text) {
    this.text = text;
    x_center = x_dim/2;
    y_center = y_dim/2;
    this.pos = createVector(x_center, y_center);
    this.vel = createVector(random(-0.5, 0.5), random(-0.5, 0.5));
    this.acc = createVector(0, 0);
    this.life = 0;
  }

  applyForce(force) {
    this.acc.add(force);
  }

  move() {
    this.vel.add(this.acc);
    this.pos.add(this.vel);
    this.acc.mult(0);
    this.life++;
    if (this.pos.x < 0 || this.pos.x > width) {
      this.vel.x *= -0.5;
    }
    if (this.pos.y < 0 || this.pos.y > height) {
      this.vel.y *= -0.5;
    }
  }

  display() {
    text(this.text, this.pos.x, this.pos.y);
  }
}

function draw() {
  background("#f2e9e4"); 

  for (let i = phrases.length - 1; i >= 0; i--) {
    let mouse = createVector(mouseX, mouseY);
    let direction = p5.Vector.sub(phrases[i].pos, mouse);
    let d = direction.mag();
    direction.normalize();
    d = constrain(d, 0, 50);
    let strength = (50 - d) * 0.01;
    direction.mult(strength);
    phrases[i].applyForce(direction);
    phrases[i].move();
    phrases[i].display();

    if (phrases[i].life > 400) {
      phrases.splice(i, 1);
    }
  }

  if (playing) {
    setTimeout(function () {
      let randomPhrase = newPhrases[floor(random(newPhrases.length))];
      speech.speak(randomPhrase);
      let p = new Phrase(randomPhrase);
      phrases.push(p);
    }, 5000);
  }
}



