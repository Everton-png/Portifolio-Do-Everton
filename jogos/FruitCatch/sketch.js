let fundoimagem
let fundo



let cesta
let cestaimagem



let macaimagem
let maca


let peraimagem
let pera

let bananaimagem
let banana

let pontos = 0
let tempo = 30


let gamestate = "iniciar"


let macagrupo
let peragrupo
let bananagrupo

function preload(){

    fundoimagem = loadImage("Fundo.jpg")
    cestaimagem = loadImage("Cesta.png")
    macaimagem = loadImage("Maca.png")
    peraimagem = loadImage("Pera.png")
    bananaimagem = loadImage("Banana.png")
}



function setup(){
createCanvas(600,600)

    fundo = createSprite(300,300,20,20)
    fundo.addImage("Fundo.jpg", fundoimagem)
    fundo.scale = 0.175


    cesta = createSprite(300,540,20,20)
    cesta.addImage("Cesta.png", cestaimagem)
    cesta.scale = 0.9




   

    macagrupo = createGroup();

     bananagrupo = createGroup();


      peragrupo = createGroup();

     


}




function draw(){
    background("black")


     drawSprites();
    
   
   
if (gamestate == "iniciar"){

    iniciar();
}

   
   
if (gamestate == "jogar"){

    jogar();
}

if (gamestate == "perdeu"){

    perdeu();
}



   cesta.setCollider("rectangle",0,0,80,60)








   



    textSize(20)
    fill("blue")
    text("Points: " + pontos, 100,50)


    
    textSize(20)
    fill("green")
    text("Time: " + tempo, 420,50)


}







function criarmaca(){


    if (frameCount % 60 == 0){

    maca  = createSprite(random(40,560),-40,20,20)
     maca.addImage("Maca.png", macaimagem)
     maca.scale = 0.35
     maca.velocityY = 6
     maca.lifetime = 400
      
      maca.setCollider("circle",0,46,90)
    macagrupo.add(maca)

    }

    

    

}




function criarpera(){

if (frameCount % 140 == 0){
   pera = createSprite(400,-40,20,20)
     pera.addImage("Pera.png", peraimagem)
    pera .scale = 0.2
    pera.velocityY = 6
    pera.lifetime = 400
    pera.setCollider("circle",0,46,140)
    peragrupo.add(pera)
}
   
}



function criarbanana(){
    if(frameCount % 220 == 0){
        banana = createSprite(560,-40,20,20)
     banana.addImage("Banana.png", bananaimagem)
     banana.scale = 0.2
     banana.velocityY = 6
     banana.lifetime = 400
    
     banana.setCollider("circle",0,46,140)
     bananagrupo.add(banana)
    }
}






function iniciar(){


    cesta.x = 300
    cesta.y = 540


 pontos = 0
tempo = 30


    textSize(40)
    fill("yellow")
    text("Press Q To Start",170,300)


    if(keyDown("q")){
        gamestate = "jogar"
    }
}
 






function jogar(){
    criarmaca()

criarpera()

criarbanana()



if (frameCount % 26 == 0){

    tempo = tempo -1
}


for (let x = 0;x < macagrupo.length; x = x +1){

    if (cesta.isTouching(macagrupo[x])){

        pontos = pontos +5
        macagrupo[x].remove()

    }
}



for (let y = 0;y < peragrupo.length; y = y +1){

    if (cesta.isTouching(peragrupo[y])){

        pontos = pontos +5
        peragrupo[y].remove()

    }
}




for (let z = 0;z < bananagrupo.length; z = z +1){

    if (cesta.isTouching(bananagrupo[z])){

        pontos = pontos +5
        bananagrupo[z].remove()

    }
}


    if(keyDown("d")){
        cesta.x +=9
    }

       if(keyDown("a")){
        cesta.x -=9
    }



    if (tempo == 0){
        gamestate = "perdeu"
    }

}



function perdeu(){

     textSize(30)
    fill("cyan")
    text("Time Out Press R To Restart",100,300)


    if(keyDown("r")){
        gamestate = "iniciar"
    }

}