var jogador;
var grupoinimigo;
var grupoinimigo2;
var grupoinimigo3;
var grupobullet;

var jogadorimagem

var inimigo1imagem
var inimigo2imagem
var inimigo3imagem

var gamestate = "iniciar";
var life = 3;
var Points = 0;

function preload() {
  jogadorimagem = loadImage("./nave.png")
    inimigo1imagem = loadImage("./inimigo1.png")
     inimigo2imagem = loadImage("./inimigo2.png")
      inimigo3imagem = loadImage("./inimigo3.png")
}

function setup() {
  createCanvas(390, 390);

  jogador = createSprite(169, 359, 20, 20);
  jogador.addImage("nave.png",jogadorimagem);
  jogador.scale = 0.2;

  grupoinimigo = createGroup();
  grupoinimigo2 = createGroup();
  grupoinimigo3 = createGroup();
  grupobullet = createGroup();
}

function draw() {
  background("black");
 drawSprites();


  textSize(40);
  fill("red");
  text("vida: " + life, 20, 368);
  fill("white");
  text("Points: " + Points, 116, 32);


 if (gamestate == "iniciar"){
    iniciar()
}

if (gamestate == "jogar"){
    jogar()
}


if (gamestate == "perdeu"){
    perdeu()
}

if (gamestate == "restart"){
    restart()
}
  
}

function criarbullet() {
  var bullet = createSprite(jogador.x, jogador.y, 10, 20);
  bullet.shapeColor = 'yellow';
  bullet.velocityY = -6;
  grupobullet.add(bullet);
}

function criarinimigo1() {
  if (frameCount % 90 == 0) {
    var inimigo = createSprite(random(50, 370), 28, 20, 20);
    inimigo.addImage("inimigo1",inimigo1imagem);
    inimigo.scale = 0.1;
    inimigo.velocityY = 3;
    inimigo.lifetime = 200;
    grupoinimigo.add(inimigo);
  }
}

function criarinimigo2() {
  if (frameCount % 120 == 0) {
    var inimigo2 = createSprite(random(50, 370), 28, 20, 20);
    inimigo2.addImage("inimigo2", inimigo2imagem);
    inimigo2.scale = 0.10;
    inimigo2.velocityY = 3;
    inimigo2.lifetime = 200;
    grupoinimigo2.add(inimigo2);
  }
}

function criarinimigo3() {
  if (frameCount % 200 == 0) {
    var inimigo3 = createSprite(random(50, 370), 28, 20, 20);
    inimigo3.addImage("inimigo3",inimigo3imagem);
    inimigo3.scale = 0.10;
    inimigo3.velocityY = 3;
    inimigo3.lifetime = 200;
    // correção: adicionar no grupo 3
    grupoinimigo3.add(inimigo3);
  }
}

function lifecontrol() {
  life = life - 1;

  if (life >= 1) {
    gamestate = "iniciar";
  } else {
    gamestate = "perdeu";
  }
}

function iniciar() {

    grupoinimigo.setVelocityEach(0);
    grupoinimigo2.setVelocityEach(0);
    grupoinimigo3.setVisibleEach(0);

    jogador.x = 189;
    jogador.y = 359;

    textSize(46);
    fill("Yellow");
    textFont("Aptos Black");
    text("Press Enter To Start ", 10, 200);

    grupoinimigo.destroyEach();
    grupoinimigo2.destroyEach();
    grupoinimigo3.destroyEach();

      if (keyDown(ENTER)) {
    gamestate = "jogar";
  }


}

function jogar() {

    if (jogador.x > 365) {
    jogador.x = 365;
  }

  if (jogador.x < 25) {
    jogador.x = 25;
  }
    criarinimigo1();
    criarinimigo2();
    criarinimigo3();

    if (keyDown("a")) {
      jogador.x -= 10;
    }

    if (keyDown("d")) {
      jogador.x += 10;
    }

    if (keyWentDown("q")) {
      criarbullet();
    }

    for (var x = 0; x < grupoinimigo.length; x = x + 1) {
      for (var y = 0; y < grupobullet.length; y = y + 1) {
        if (grupoinimigo[x] && grupobullet[y] && grupobullet[y].isTouching(grupoinimigo[x])) {
          grupoinimigo[x].destroy();
          grupobullet[y].destroy();
          Points = Points + 5;
        }
      }
    }

    for (var x = 0; x < grupoinimigo2.length; x = x + 1) {
      for (var y = 0; y < grupobullet.length; y = y + 1) {
        if (grupoinimigo2[x] && grupobullet[y] && grupobullet[y].isTouching(grupoinimigo2[x])) {
          grupoinimigo2[x].destroy();
          grupobullet[y].destroy();
          Points = Points + 10;
        }
      }
    }

    for (var x = 0; x < grupoinimigo3.length; x = x + 1) {
      for (var y = 0; y < grupobullet.length; y = y + 1) {
        if (grupoinimigo3[x] && grupobullet[y] && grupobullet[y].isTouching(grupoinimigo3[x])) {
          grupoinimigo3[x].destroy();
          grupobullet[y].destroy();
          Points = Points + 15;
        }
      }
    }

    for (var x = 0; x < grupoinimigo.length; x = x + 1) {
      if (jogador.isTouching(grupoinimigo[x])) {
        lifecontrol();
        grupoinimigo[x].destroy();
      }
    }

    for (var x = 0; x < grupoinimigo2.length; x = x + 1) {
      if (jogador.isTouching(grupoinimigo2[x])) {
        lifecontrol();
        grupoinimigo2[x].destroy();
      }
    }

    for (var x = 0; x < grupoinimigo3.length; x = x + 1) {
      if (jogador.isTouching(grupoinimigo3[x])) {
        lifecontrol();
        grupoinimigo3[x].destroy();
      }
    }

}

function perdeu() {

    textSize(25);
    fill("blue");
    text("You lose press space for restart", 10, 200);

    grupoinimigo.destroyEach();
    grupoinimigo2.destroyEach();
    grupoinimigo3.destroyEach();

    if (keyDown("space")) {
      gamestate = "restart";
    }
  
}

function restart() {

    life = 3;
    Points = 0;
    gamestate = "iniciar";
  
}