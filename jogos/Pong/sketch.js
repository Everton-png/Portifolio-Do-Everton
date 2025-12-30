

let barra1

let  barra2

let bola



let chao


let rede

let teto



let pontos1 = 0
let pontos2 = 0

let gamestate = "iniciar"

function setup(){
    createCanvas(600,600)


bola = createSprite(300,300,20,20)


for (let y = 0; y<600; y = y +15){
        

        rede = createSprite(300,y,1,5)

    }

    

    bola.velocityX = 5
bola.velocityY = 5



barra1 = createSprite (50,300, 20,120)

barra2 = createSprite (550,300, 20,120)

teto = createSprite(300,0,1000,20)

chao = createSprite(300,600,1000,20)

}


function draw(){
    background("black")



    if (gamestate == "iniciar"){
        iniciar();
    }

        if (gamestate == "jogar"){
        jogar();
    }


            if (gamestate == "perdeu"){
        perdeu();
    }


            if (gamestate == "reiniciar"){
        reiniciar();
    }


                if (gamestate == "ganhou"){
        ganhou();
    }



    barra1.y = bola.y 


    teto.visible = false
    chao.visible = false




    drawSprites();

    textSize(40)
    fill("white")
    text(""+ pontos1, 250,100)
    text("/", 275,100)
    text(""+ pontos2, 295,100)
}





function iniciar (){

  

    bola.x = 300
    bola.y = 300

    barra1.y = 300
    barra2.y = 300

    textSize(40)
    fill("yellow")
    text("PRESS Q TO START",100,290)

    if (keyDown("q")){
        gamestate = "jogar"
    }
}



function jogar(){

        if (barra2.y < 70){
        barra2.y = 70
    }

      if (barra2.y > 530){
        barra2.y = 530
    }

        if (barra1.y < 70){
        barra1.y = 70
    }

      if (barra1.y > 530){
        barra1.y = 530
    }

    if (keyDown("s")){


        barra2.y += 9
    }


        if (keyDown("w")){


        barra2.y -= 9
    }


    if (bola.x > 600) {
        gamestate = "iniciar"
        pontos1 += 1
    }


    bola.bounceOff(barra2)
      bola.bounceOff(barra1)

    bola.bounceOff(teto)
        bola.bounceOff(chao)




        if (pontos1 == 5){
            gamestate = "perdeu"
        }

          if (pontos2 == 5){
            gamestate = "ganhou"
        }

}



function ganhou (){

        bola.x = 300
    bola.y = 300

    barra1.y = 300
    barra2.y = 300

    textSize(40)
    fill("yellow")
    text("YOU WON",130,240)
    text("PRESS R TO RESTART",100,290)

    if (keyDown("r")){
        gamestate = "reiniciar"
    }
}


function perdeu (){

        bola.x = 300
    bola.y = 300

    barra1.y = 300
    barra2.y = 300

    textSize(40)
    fill("yellow")
    text("GAME OVER",130,240)
    text("PRESS R TO RESTART",100,290)

    if (keyDown("r")){
        gamestate = "reiniciar"
    }
}

 function reiniciar(){
    pontos1 = 0
    pontos2 = 0

    gamestate = "iniciar"
 }



