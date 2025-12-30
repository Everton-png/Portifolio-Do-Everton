let car
let carimage


let inimigo1grupo
let inimigo2grupo
let inimigo3grupo
let coin1grupo
let coin2grupo
let coin3grupo


let gamestate = "iniciar"


let inimigo1
let inimigo1image

let inimigo2
let inimigo2image

let inimigo3
let inimigo3image

let points = 0 
let tempo = 60

let coin1
let coin1image

let coin2
let coin2image

let coin3
let coin3image

let fundo
let fundoimagem
function preload(){
    carimage = loadImage("carro0.png")
    inimigo1image = loadImage("inimigo10.png")
    inimigo2image = loadImage("inimigo20.png")
    inimigo3image = loadImage("inimigo30.png")
    fundoimagem = loadImage("fundo0.png")
    coin1image = loadImage("coin10.png")
    coin2image = loadImage("coin20.png")
    coin3image = loadImage("coin30.png")
}

function setup(){
createCanvas(600,600)


fundo = createSprite(300,300,1200,1200)
fundo.addImage("fundo0.png", fundoimagem)
fundo.scale = 1.5

car = createSprite(80,300,20,20)
car.addImage("carro0.png", carimage)
car.scale = 0.3






inimigo1grupo = createGroup();
inimigo2grupo = createGroup();

inimigo3grupo = createGroup();

coin1grupo = createGroup();
coin2grupo = createGroup();
coin3grupo = createGroup();



}




function draw(){
background("black")
drawSprites();

if (gamestate == "iniciar"){

    iniciar();


}

if (gamestate == "jogo"){

    jogar();


}


if (gamestate == "end"){

  end();


}

if (gamestate == "reiniciar"){

  restart();


}








    


    textSize(40)
    fill("blue")
    text("Points: "+points, 220,40)


    textSize(40)
fill("black")
text("" + tempo, 300, 490)

}






function spawninimigo1(){
    if (frameCount % 60 == 0){

        inimigo1 = createSprite(650,random(40,560),20,20)
        inimigo1.addImage("inimigo10.png", inimigo1image)
        inimigo1.scale = 0.4
        inimigo1.lifetime = 400

        inimigo1.velocityX -= 5


        inimigo1grupo.add(inimigo1)

    }
}


function spawninimigo2(){
    if (frameCount % 110 == 0){

        inimigo2 = createSprite(650,random(40,560),20,20)
        inimigo2.addImage("inimigo20.png", inimigo2image)
        inimigo2.scale = 0.4
        inimigo2.lifetime = 400

        inimigo2.velocityX -= 5


        inimigo2grupo.add(inimigo2)

    }
}

function spawninimigo3(){
    if (frameCount % 170 == 0){

        inimigo3 = createSprite(650,random(40,560),20,20)
        inimigo3.addImage("inimigo30.png", inimigo3image)
        inimigo3.scale = 0.4
        inimigo3.lifetime = 400

        inimigo3.velocityX -= 5


        inimigo3grupo.add(inimigo3)

    }
}





function spawncoin1(){
    if (frameCount % 80 == 0){

        coin1 = createSprite(650,random(40,560),20,20)
       coin1.addImage("coin10.png", coin1image)
       coin1.scale = 0.2
       coin1.lifetime = 400

        coin1.velocityX -= 5


        coin1grupo.add(coin1)

    }
}


function spawncoin2(){
    if (frameCount % 180 == 0){

        coin2 = createSprite(650,random(40,560),20,20)
       coin2.addImage("coin20.png", coin2image)
       coin2.scale = 0.2
       coin2.lifetime = 400

        coin2.velocityX -= 5


        coin2grupo.add(coin2)

    }
}


function spawncoin3(){
    if (frameCount % 240 == 0){

        coin3 = createSprite(650,random(40,560),20,20)
       coin3.addImage("coin30.png", coin3image)
       coin3.scale = 0.2
       coin3.lifetime = 400

        coin3.velocityX -= 5


        coin3grupo.add(coin3)

    }
}




function iniciar(){
    car.y = 300


    inimigo1grupo.destroyEach();
    inimigo2grupo.destroyEach();
    inimigo3grupo.destroyEach();
    coin1grupo.destroyEach();
    coin2grupo.destroyEach();
    coin3grupo.destroyEach();


points = 0

textSize(40)
fill("yellow")
text("Pressione Q para começar", 50, 300)


if (keyDown("q")){
    gamestate = "jogo"
}

}


function jogar(){
 for (var x = 0;x< inimigo1grupo.length;x = x +1){
    if(inimigo1grupo[x]&&car&&car.isTouching(inimigo1grupo[x])){
       inimigo1grupo[x].destroy();
       points -= 5
       
       
     }
    
  }


  
 for (var x = 0;x< inimigo2grupo.length;x = x +1){
    if(inimigo2grupo[x]&&car&&car.isTouching(inimigo2grupo[x])){
       inimigo2grupo[x].destroy();
       points -= 10
       
       
     }
    
  }

  
 for (var x = 0;x< inimigo3grupo.length;x = x +1){
    if(inimigo3grupo[x]&&car&&car.isTouching(inimigo3grupo[x])){
       inimigo3grupo[x].destroy();
       points -= 15
       
       
     }
    
  }

  for (var x = 0;x< coin1grupo.length;x = x +1){
    if(coin1grupo[x]&&car&&car.isTouching(coin1grupo[x])){
       coin1grupo[x].destroy();
       points += 5
       
       
     }
    
  }


  for (var x = 0;x< coin2grupo.length;x = x +1){
    if(coin2grupo[x]&&car&&car.isTouching(coin2grupo[x])){
       coin2grupo[x].destroy();
       points += 10
       
       
     }
    
  }


  for (var x = 0;x< coin3grupo.length;x = x +1){
    if(coin3grupo[x]&&car&&car.isTouching(coin3grupo[x])){
       coin3grupo[x].destroy();
       points += 15
       
       
     }
    
  }



if (frameCount% 24==0){
    tempo = tempo -1
}

if (points < 0 || tempo <= 0 ){

    gamestate = "end"

}


if (keyDown("s")){
    
car.y += 9

}


if (keyDown("w")){
    
car.y -= 9

}

if (car.y <=30){
    car.y = 30
}

if (car.y >=570){
    car.y = 570
}








spawninimigo1();
spawninimigo2();
spawninimigo3();
spawncoin1();
spawncoin2();
spawncoin3();





}


function end(){
    car.y = 300


    coin1grupo.destroyEach()
     coin2grupo.destroyEach()
      coin3grupo.destroyEach()



       inimigo1grupo.destroyEach()
        inimigo2grupo.destroyEach()
         inimigo3grupo.destroyEach()


         textSize(40)
         fill("orange")
         text("You Lost Press R To Restart", 50, 300)
        text("Your Points Was: " + points, 90, 360)

         if(keyDown("r")){
            gamestate = "reiniciar"
         }
}


function restart(){
    points = 0 

    tempo = 60

    gamestate = "iniciar"
}