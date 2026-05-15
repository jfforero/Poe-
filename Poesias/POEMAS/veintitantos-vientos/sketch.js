document.oncontextmenu = () => false;

let tex;
let sphereRadius = 100;
let audio;
let playPauseBtn;
let easycam; 
let mic; // Microphone object
let isMicActive = false; // Flag to control microphone activation
const textureFilenames = [
  'images/lazaro1.png',
  'images/lazaro2.png',
  'images/lazaro3.png',
  'images/lazaro4.png',
  'images/lazaro5.png',
  'images/lazaro6.png',
  'images/lazaro7.png',
  'images/lazaro8.png',
  'images/lazaro9.png',
  'images/lazaro10.png',
  'images/lazaro11.png',
  'images/lazaro12.png',
  'images/lazaro13.png',
  'images/lazaro14.png',
  'images/lazaro15.png',
  'images/lazaro16.png',
  'images/lazaro17.png',
  'images/lazaro18.png',
  'images/lazaro19.png',
  'images/lazaro20.png',
  'images/lazaro21.png',
  'images/lazaro22.png',
  'images/lazaro23.png',
  'images/lazaro24.png',
  

];
let currentTextureIndex = 0; // Index of the currently used texture

function preload() {
  loadNewTexture();
  audio = loadSound('aurora.mp3', () => {
    //audio.loop(false);
    audio.onended(endAudio);
  });
}
/*
function loadNewTexture() {
  tex = loadImage(textureFilenames[currentTextureIndex]);
  currentTextureIndex = (currentTextureIndex + 1) % textureFilenames.length;
}
*/
function loadNewTexture() {
  let randomIndex = Math.floor(Math.random() * textureFilenames.length);
  tex = loadImage(textureFilenames[randomIndex]);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  easycam.setViewport([0, 0, windowWidth, windowHeight]);
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);
  setAttributes('antialias', true);
  noStroke();
  
  audio.play();
  //playPauseBtn.textContent = 'Detener';
  isMicActive = true;
  
  fft = new p5.FFT(0.8, 16);
  easycam = createEasyCam();

  // Initialize microphone but don't start it yet
  mic = new p5.AudioIn();
  
  // Add an event listener to the illumination slider
  let illuminationSlider = document.getElementById('illumination-slider');
  illuminationSlider.addEventListener('input', setAudioVolume);

  playPauseBtn = document.getElementById('play-pause-btn');
  playPauseBtn.addEventListener('click', toggleAudio);
  audio.setVolume(0.25);
}

function toggleAudio() {
  if (audio.isPlaying()) {
    audio.pause();
    isMicActive = false;
    playPauseBtn.textContent = 'Revivir';
  } else {
    audio.play();
    playPauseBtn.textContent = 'Detener';
    isMicActive = true;
    audio.setVolume(0.25);
  }
}

function setAudioVolume() {
  let illuminationSlider = document.getElementById('illumination-slider');
  let volume = parseFloat(illuminationSlider.value);
  audio.setVolume(volume);
}

function endAudio() {
  // Reset the audio to the beginning when it finishes
  audio.stop();
  playPauseBtn.textContent = 'Revivir';
  isMicActive = true; // Enable microphone after audio ends
  mic.start(); // Start the microphone after audio ends
  loadNewTexture(); // Load a new texture after audio ends
}

function draw() {
  background(0);
  
  let micLevel = mic.getLevel() * 2500;
  let spectrum = fft.analyze();
  let lightColor = color(spectrum[0], spectrum[1], spectrum[2]);
  
  directionalLight(lightColor, 1000, 0, 0);
  directionalLight(lightColor, -1000, 0, 0);
  directionalLight(lightColor, 0, -1000, 0);
  directionalLight(lightColor, 0, 1000, 0);
  
  if (isMicActive) {
    lightColor = color(micLevel, micLevel, micLevel);
    directionalLight(lightColor, 1000, 0, 0);
    directionalLight(lightColor, -1000, 0, 0);
    directionalLight(lightColor, 0, -1000, 0);
    directionalLight(lightColor, 0, 1000, 0);
  }

  // Apply the texture to the sphere
  texture(tex);
  // Draw the sphere
  sphere(sphereRadius);
}