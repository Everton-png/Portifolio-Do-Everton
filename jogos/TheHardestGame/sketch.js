let player

let parede1
let parede2
let parede3
let parede4
let parede5
let parede6
let parede7
let parede8
let parede9
let parede10
let parede11
let parede12

let grupoinimigo

let gamestate = "iniciar"

let inimigo1
let inimigo2
let inimigo3
let inimigo4

let mortes = 0

let comeco
let fim

function setup() {
  createCanvas(600, 600)

  grupoinimigo = createGroup()

  inimigo1 = createSprite(195, 300, 20, 20)
  inimigo1.shapeColor = "red"
  inimigo1.velocityY = -15
  grupoinimigo.add(inimigo1)

  inimigo2 = createSprite(260, 300, 20, 20)
  inimigo2.shapeColor = "red"
  inimigo2.velocityY = 15
  grupoinimigo.add(inimigo2)

  inimigo3 = createSprite(320, 300, 20, 20)
  inimigo3.shapeColor = "red"
  inimigo3.velocityY = -15
  grupoinimigo.add(inimigo3)

  inimigo4 = createSprite(385, 300, 20, 20)
  inimigo4.shapeColor = "red"
  inimigo4.velocityY = 15
  grupoinimigo.add(inimigo4)

  comeco = createSprite(112, 300, 86, 77)
  comeco.shapeColor = "lightblue"

  fim = createSprite(467, 300, 96, 77)
  fim.shapeColor = "lightblue"

  player = createSprite(100, 300, 20, 20)
  player.shapeColor = "green"

  parede1 = createSprite(70, 300, 5, 80)
  parede2 = createSprite(110, 260, 85, 5)
  parede3 = createSprite(110, 340, 85, 5)
  parede4 = createSprite(152, 223, 5, 78)
  parede5 = createSprite(152, 377, 5, 78)
  parede6 = createSprite(285, 187, 272, 5)
  parede7 = createSprite(285, 417, 272, 5)
  parede8 = createSprite(422, 224, 5, 80)
  parede9 = createSprite(422, 377, 5, 85)
  parede10 = createSprite(518, 300, 5, 80)
  parede11 = createSprite(472, 261, 96, 5)
  parede12 = createSprite(472, 337, 96, 5)
}

function draw() {
  background("lightgray")

  
  for (let i = 0; i < grupoinimigo.length; i++) {
    let inimigo = grupoinimigo[i]
    if (player.isTouching(inimigo)) {
      gamestate = "iniciar"
      mortes += 1
    }
  }

  if (gamestate == "iniciar") {
    iniciar()
  }

  if (gamestate == "jogar") {
    jogar()
  }

    if (gamestate == "ganhou") {
    ganhou()
  }

      if (gamestate == "reiniciar") {
    reiniciar()
  }

  


  if (player.isTouching(fim)){
       gamestate = "ganhou"
  }

  inimigo1.bounceOff(parede1)
  inimigo1.bounceOff(parede2)
  inimigo1.bounceOff(parede3)
  inimigo1.bounceOff(parede4)
  inimigo1.bounceOff(parede5)
  inimigo1.bounceOff(parede6)
  inimigo1.bounceOff(parede7)
  inimigo1.bounceOff(parede8)
  inimigo1.bounceOff(parede9)
  inimigo1.bounceOff(parede10)
  inimigo1.bounceOff(parede11)
  inimigo1.bounceOff(parede12)

  inimigo2.bounceOff(parede1)
  inimigo2.bounceOff(parede2)
  inimigo2.bounceOff(parede3)
  inimigo2.bounceOff(parede4)
  inimigo2.bounceOff(parede5)
  inimigo2.bounceOff(parede6)
  inimigo2.bounceOff(parede7)
  inimigo2.bounceOff(parede8)
  inimigo2.bounceOff(parede9)
  inimigo2.bounceOff(parede10)
  inimigo2.bounceOff(parede11)
  inimigo2.bounceOff(parede12)

  inimigo3.bounceOff(parede1)
  inimigo3.bounceOff(parede2)
  inimigo3.bounceOff(parede3)
  inimigo3.bounceOff(parede4)
  inimigo3.bounceOff(parede5)
  inimigo3.bounceOff(parede6)
  inimigo3.bounceOff(parede7)
  inimigo3.bounceOff(parede8)
  inimigo3.bounceOff(parede9)
  inimigo3.bounceOff(parede10)
  inimigo3.bounceOff(parede11)
  inimigo3.bounceOff(parede12)

  inimigo4.bounceOff(parede1)
  inimigo4.bounceOff(parede2)
  inimigo4.bounceOff(parede3)
  inimigo4.bounceOff(parede4)
  inimigo4.bounceOff(parede5)
  inimigo4.bounceOff(parede6)
  inimigo4.bounceOff(parede7)
  inimigo4.bounceOff(parede8)
  inimigo4.bounceOff(parede9)
  inimigo4.bounceOff(parede10)
  inimigo4.bounceOff(parede11)
  inimigo4.bounceOff(parede12)

  player.collide(parede1)
  player.collide(parede2)
  player.collide(parede3)
  player.collide(parede4)
  player.collide(parede5)
  player.collide(parede6)
  player.collide(parede7)
  player.collide(parede8)
  player.collide(parede9)
  player.collide(parede10)
  player.collide(parede11)
  player.collide(parede12)

  drawSprites()

  textSize(20)
  fill("green")
  text("mortes: " + mortes, 400, 100)
}

function iniciar() {
  inimigo1.y = 300
  inimigo2.y = 300
  inimigo3.y = 300
  inimigo4.y = 300

  player.x = 100
  player.y = 300

  textSize(30)
  fill("yellow")
  text("Press Q To Start", 170, 270)

  if (keyDown("q")) {
    gamestate = "jogar"
  }
}

function jogar() {
  if (keyDown("w")) {
    player.y -= 5
  }

  if (keyDown("s")) {
    player.y += 5
  }

  if (keyDown("a")) {
    player.x -= 5
  }

  if (keyDown("d")) {
    player.x += 5
  }
}



function ganhou(){
         inimigo1.y = 300
  inimigo2.y = 300
  inimigo3.y = 300
  inimigo4.y = 300

  player.x = 100
  player.y = 300

  textSize(30)
  fill("yellow")
  text("You Won Press R To Restart", 130, 170)

  if (keyDown("r")) {
    gamestate = "reiniciar"
  }

}


function reiniciar(){
       mortes = 0

       gamestate = "iniciar"
}