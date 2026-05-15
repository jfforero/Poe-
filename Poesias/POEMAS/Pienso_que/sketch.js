let outputP3;


function setup() { 
  noCanvas();
  background(255);
  textAlign(LEFT, TOP);
   textFont(font);
  textSize(24);
  genButton = createButton("Pienso que ...");
  genButton.mousePressed(generate);
  outputP2 = createP("");
  outputP1 = createP("");

} 

function preload() {
  font = loadFont('font1.ttf');
}



function draw() { 
  
}

function generate() {
  var grammar = tracery.createGrammar(grammarSource);
  grammar.addModifiers(tracery.baseEngModifiers);
  var output_line1 = grammar.flatten("#origin1#");
  outputP1.html(output_line1);
  var output_line2 = grammar.flatten("#origin2#");
  outputP2.html(output_line2);
  outputP3= createP("Porfavor no te vayas!");
}

var grammarSource = {

  "origin1": " lejos de #verbos#, lejos de #verbos#",
  "origin2": "Pienso que estoy",
  "origin3": "Porfavor no te vayas,",

verbos: ["ser", "estar", "tener", "haber", "hacer", "decir", "ver", "ir", "dar", "poder", "querer", "saber", "llegar", "deber", "poner", "venir", "llevar", "traer", "establecer", "tomar", "salir", "vivir", "trabajar", "creer", "hablar", "entender", "conocer", "empezar", "comprar", "buscar", "necesitar", "sentir", "mantener", "correr"],

};