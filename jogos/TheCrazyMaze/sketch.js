let jogador
let jogadorimagem
let fundo
let fundoimagem
let moedaexibir
let moedaimage

let grupomoedas
let coins = 0


let moeda1
let moeda2
let moeda3
let moeda4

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
let parede13
let parede14
let parede15
let parede16
let parede17
let parede18
let parede19
let parede20
let parede21
let parede22
let parede23
let parede24
let parede25
let parede26
let parede27
let parede28
let parede29
let parede30
let parede31
let parede32
let parede33
let parede34
let parede35
let parede36
let parede37
let parede38
let parede39
let parede40
let parede41

let medalha
let medalhaimage


let gamestate = "iniciar"

function preload() {
  jogadorimagem = loadImage("./player.png")
  fundoimagem = loadImage("./fundo.png")
  moedaimage = loadImage("./coin.png")
  medalhaimage = loadImage("./medalha.png")
}

function setup() {
  createCanvas(400, 400)

    fundo = createSprite(300, 300, 2400, 2400)
  fundo.addImage("fundo.png",fundoimagem)
  fundo.scale = 0.9


 parede1= createSprite(395,0,10 ,800)
 parede1.shapeColor = "black"
 
 parede2 = createSprite(0,5,800,10)
 parede2.shapeColor = "black"
 
 parede3 = createSprite(5,0,10,400)
 parede3.shapeColor= "black"
 
 parede4 = createSprite(0,395,800,10)
 parede4.shapeColor= "black"

 parede5=createSprite(5,350,10,200)
 parede5.shapeColor= "black"

 parede6=createSprite(5,350,10,200)
 parede6.shapeColor= "black"
 
 parede7=createSprite(334,160,10,250)
 parede7.shapeColor= "black"

  parede8=createSprite(324,285,30,10)
 parede8.shapeColor= "black"
 
  parede9=createSprite(310,300,9,40)
 parede9.shapeColor= "black"
 
  parede10=createSprite(323,325,35,10)
 parede10.shapeColor= "black"
 
 parede11=createSprite(335,360,10,80)
 parede11.shapeColor= "red"
 
 parede12=createSprite(360,140,60,10)
 parede12.shapeColor= "black"
 
 parede13=createSprite(230,375,10,90)
 parede13.shapeColor= "black"
 
 parede14=createSprite(245,325,40,10)
 parede14.shapeColor= "black"
 
 parede15=createSprite(265,305,10,50)
 parede15.shapeColor= "black"
 
 parede16=createSprite(220,285,80,10)
 parede16.shapeColor= "black"
 
 parede17=createSprite(185,320,10,60)
 parede17.shapeColor= "black"
 
 parede18=createSprite(120,350,140,10)
 parede18.shapeColor= "black"
  
 parede19=createSprite(50,330,10,50)
 parede19.shapeColor= "black"
 
 parede20=createSprite(65,300,40,10)
 parede20.shapeColor= "black"
 
 parede21=createSprite(10,250,130,10)
 parede21.shapeColor= "black"
 
 parede22=createSprite(80,210,10,90)
 parede22.shapeColor= "black"
 
 parede23=createSprite(60,170,30,10)
 parede23.shapeColor= "black"
 
 parede24=createSprite(45,110,10,130)
 parede24.shapeColor= "black"
 
 parede25=createSprite(70,75,45,10)
 parede25.shapeColor= "black"

 parede26=createSprite(130,0,10,80)
  parede26.shapeColor= "black"
  
 parede27=createSprite(170,40,90,10)
 parede27.shapeColor= "black"
 
 parede28=createSprite(210,0,10,80)
 parede28.shapeColor= "black"
 
 parede29=createSprite(275,209.5,115,10)
 parede29.shapeColor= "black"
 
 parede30=createSprite(220,192,10,45)
 parede30.shapeColor= "black"
 
  parede31=createSprite(235,170,40,10)
 parede31.shapeColor= "black"
 
  parede32=createSprite(250,145,10,55)
 parede32.shapeColor= "black"

 parede33=createSprite(192.5,120,125,10)
 parede33.shapeColor= "black"
 
 parede34=createSprite(185,170,10,90)
 parede34.shapeColor= "black"
 
 parede35=createSprite(160,210,60,10)
 parede35.shapeColor= "black"
 
 parede36=createSprite(125,255,10,100)
 parede36.shapeColor= "black"
 
 parede37=createSprite(145,130,10,85)
 parede37.shapeColor= "black"

 parede38=createSprite(215,83,150,10)
 parede38.shapeColor= "black"
 
parede39=createSprite(285,65,10,40)
 parede39.shapeColor= "black"
 
 parede40=createSprite(275,50,25,10)
 parede40.shapeColor= "black"
 
parede41=createSprite(130,168,37,10)
 parede41.shapeColor= "black"


  jogador = createSprite(20, 220, 20, 20)
  jogador.addImage("player.png",jogadorimagem)
  jogador.scale = 0.08

  moedaexibir = createSprite(150, 22, 170, 20)
  moedaexibir.addImage("coin.png",moedaimage)
  moedaexibir.scale = 0.35

  
  criarmoedas()

  medalha = createSprite(365,200,20,20)
  medalha.addImage ("medalha.png", medalhaimage)
  medalha.scale = 0.3
}

function draw() {
  background("black")
    drawSprites()

  







if (gamestate == "iniciar"){
    inicio();
}


if (gamestate == "jogar"){
    jogar();
}


if (gamestate == "restart"){
    restart();
}
 

 


  textSize(15)
  fill("green")
  text(coins + " / 4", 170, 30)
}



function criarmoedas() {
  grupomoedas = new Group()

 
    
   moeda1 = createSprite(237, 190, 20, 20)
  moeda1.addImage(moedaimage)
  moeda1.scale = 0.3
  grupomoedas.add(moeda1)

 moeda2 = createSprite(240, 305, 20, 20)
  moeda2.addImage(moedaimage)
  moeda2.scale = 0.3
  grupomoedas.add(moeda2)

 moeda3 = createSprite(162, 100, 20, 20)
  moeda3.addImage(moedaimage)
  moeda3.scale = 0.3
  grupomoedas.add(moeda3)

 moeda4 = createSprite(80, 325, 20, 20)
  moeda4.addImage(moedaimage)
  moeda4.scale = 0.3
  grupomoedas.add(moeda4)


  



  
}


function inicio(){

jogador.x = 20 
jogador.y = 220



if (keyDown("ENTER")){

    gamestate = "jogar"

}


fill("yellow")
textSize(30)
text("Click ENTER To Start", 65,200)


}


function jogar () {


     for (let indice = grupomoedas.length - 1; indice >= 0; indice--) {
    let moeda = grupomoedas[indice]
    if (jogador.isTouching(moeda)) {
      moeda.remove()
      coins += 1
    }
  }



  if (keyDown("d")) {
    jogador.position.x += 2
  }
  if (keyDown("a")) {
    jogador.position.x -= 2
  }
  if (keyDown("s")) {
    jogador.position.y += 2
  }
  if (keyDown("w")) {
    jogador.position.y -= 2
  }

  if (coins >= 4) {
    parede11.destroy()
  }



  if(jogador.isTouching(medalha)){


    jogador.x = 365 
jogador.y = 200

    
    youwin();
medalha.visible = false

    

    if (keyDown("SPACE")){
        gamestate = "restart"
    }

  }

    
}


function restart(){
    coins = 0

    gamestate = "iniciar"
}

function youwin(){

    fill("green")
    textSize(30)
    text("Click SPACE To Restart" ,100,200)


}