let title = "Bello";
let poem = "solo quedamos nosotros dos buscando la salida como quien busca una rima en un poema que se escribe ";

// base sizes (will scale)
let baseTitleSize = 80;

// GUI sliders
let sliderA, sliderB, sliderDelta, sliderSize, sliderSpeed;
let labels = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("Georgia");
  textAlign(CENTER, CENTER);

  createGUI();
}

function createGUI() {
  sliderA = createSlider(1, 10, 1, 0.1);
  sliderB = createSlider(1, 10, 4, 0.1);
  sliderDelta = createSlider(0, TWO_PI, PI / 2, 0.01);
  sliderSize = createSlider(20, 100, 44, 1);
  sliderSpeed = createSlider(0.0002, 0.01, 0.001, 0.0001);

  labels = [
    createLabel("a"),
    createLabel("b"),
    createLabel("delta"),
    createLabel("size"),
    createLabel("velocity")
  ];

  updateGUIPositions();
}

function createLabel(txt) {
  let lbl = createDiv(txt);
  lbl.style("color", "#ffffffaa");
  lbl.style("font-size", "12px");
  return lbl;
}

function updateGUIPositions() {
  let margin = 20;
  let spacing = 30;

  // scale GUI based on screen width
  let guiWidth = min(180, width * 0.25);

  let sliders = [sliderA, sliderB, sliderDelta, sliderSize, sliderSpeed];

  for (let i = 0; i < sliders.length; i++) {
    let y = margin + i * spacing;

    sliders[i].position(margin, y);
    sliders[i].style("width", guiWidth + "px");

    labels[i].position(margin + guiWidth + 10, y - 5);
  }
}

function draw() {
  drawSeaBackground();

  // responsive title size
  let titleSize = baseTitleSize * (width / 1200);

  push();
  fill(240, 240, 240, 180);
  textSize(titleSize);
  text(title, width / 2, height * 0.92);
  pop();

  drawInfinityLoop();
}

function drawInfinityLoop() {
  push();
  translate(width / 2, height / 2);

  // responsive scaling of loop
  let scaleX = width * 0.3;
  let scaleY = height * 0.22;

  let a = sliderA.value();
  let b = sliderB.value();
  let delta = sliderDelta.value();

  // responsive poem size
  let poemSize = sliderSize.value() * (width / 1200);

  let speed = sliderSpeed.value();
  let time = frameCount * speed;

  for (let i = 0; i < poem.length; i++) {
    let char = poem[i];

    let t = map(i, 0, poem.length, 0, TWO_PI);
    t += time;

    let noiseFactor = noise(i * 0.01, time * 0.2);
    let amp = 0.8 + noiseFactor * 0.7;

    let x = scaleX * amp * sin(a * t + delta);
    let y = scaleY * amp * sin(b * t);

    // wave
    y += sin(frameCount * 0.01 + t * 2) * (height * 0.01);

    // 🌫️ temporal fading
    let fade = map(sin(t), -1, 1, 30, 255);

    let depth = sin(t + noiseFactor);

    if (depth > 0) {
      fill(255, 240, 240, fade);
      textSize(poemSize);
    } else {
      fill(180, 60, 60, fade * 0.7);
      textSize(poemSize * 0.85);
    }

    // rotation
    let dt = 0.01;
    let x2 = scaleX * amp * sin(a * (t + dt) + delta);
    let y2 = scaleY * amp * sin(b * (t + dt));

    let angle = atan2(y2 - y, x2 - x);

    push();
    translate(x, y);
    rotate(angle);
    text(char, 0, 0);
    pop();
  }

  pop();
}

function drawSeaBackground() {
  for (let y = 0; y < height; y++) {
    let inter = map(y, 0, height, 0, 1);

    let c = lerpColor(
      color(10, 20, 40),
      color(20, 60, 120),
      inter
    );

    stroke(c);
    line(0, y, width, y);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  updateGUIPositions();
}