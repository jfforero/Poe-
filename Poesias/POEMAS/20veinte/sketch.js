var canvas;
var x = 0, y = 0;
var stepSize = 5.0;
//var letters = "Bajamos a la orilla del río, al río, donde está la cascada, y no vimos agua, ni nubes. Me pareció sentir un mar vacío. Me pareció navegar por un mundo muerto. No tengo adónde ir, pensé. Entonces te veo, sonriéndome y riéndote, y te ríes, y luego me miras y me miras y pienso por un segundo que no es necesario volver a casa. Se nos ha hecho de noche, llueve y hace frío. Tengo la sensación de que solo vivimos en las ocasiones más pequeñas. Debemos subir y no quiero, el teleférico está averiado. La plaza de San Lázaro no está tan lejos. Caminamos cogidos del brazo, un gesto que nos tomamos muy en serio. Luchamos contra la muerte de forma sútil aunque de manera inútil y hasta a veces peligrosa. Las nubes nos detienen. Teníamos veinte y tantos vientos cuando nos conocimos y en campo 24 de agosto dejamos nuestras vidas. Teníamos veinte y tantos vientos. Veinte y tantos vientos. Tanto viento. Tanto, tanto.";
var letters = " sólo vivimos en las ocasiones más pequeñas.";
var fontSizeMin = 15;
var angleDistortion = 0.0;
var counter = 0;


function windowResized() {
  
  resizeCanvas(windowWidth, windowHeight);
}


function setup() {
  // use full screen size 
  //bg = loadImage('20veinte_p5js.jpg');
  //img = loadImage('20veinte_p5js.jpg');
  canvas = createCanvas(windowWidth, windowHeight);
  canvas.position(0,0);
  canvas.style("z-index", "-1");
  background('rgba(255,255,255,100)');
  smooth();
  cursor(CROSS);
 
  x = mouseX;
  y = mouseY;

  textAlign(LEFT);
  fill(0);

}

function draw() {
   //clear();
  // background('rgba(255,255,255,100)');
  //background(bg);
  //image(img, 0, 0);
  
    
 if (frameCount % 24 == 0 ) { // if the frameCount is divisible by 60, then a second has passed. it will stop at 0
    //pos_x = random(width);
   //pos_y = random(height);
  background(' #353b3c');
  }
  
  
  if (mouseIsPressed) {
    var d = dist(x,y, mouseX,mouseY);
    fill("#c6c7c4");
    textFont('arial');
   
    textSize(fontSizeMin+d)
    var newLetter = letters.charAt(counter);;
    stepSize = textWidth(newLetter);
    //image(img, 0, 0);
    if (d > stepSize) {
      var angle = atan2(mouseY-y, mouseX-x); 

      push();
      translate(x, y);
      rotate(angle + random(angleDistortion));
      text(newLetter, 0, 0);
      pop();

      counter++;
     if (counter > letters.length-1) counter = 0;

      x = x + cos(angle) * stepSize;
      y = y + sin(angle) * stepSize; 
    }
  }
}

function mousePressed() {
  x = mouseX;
  y = mouseY;
}

function keyTyped() {
  if (key == 's' || key == 'S') save("P_2_3_3_01.png");
}

function keyPressed() {
  // angleDistortion ctrls arrowkeys up/down 
  if (keyCode == DELETE || keyCode == BACKSPACE) clear();
  if (keyCode == UP_ARROW) angleDistortion += 0.1;
  if (keyCode == DOWN_ARROW) angleDistortion -= 0.1; 
}