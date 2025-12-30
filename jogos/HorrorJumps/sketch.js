var backgroundSprite;
var backgroundImage;

var invisibleBlockPoints;
var invisibleBlockPointsGroup;
var invisibleBlockDoor;
var invisibleBlockDoor;

var doorGroup;

var player;
var playerImage;
var playerJumpImage;

var sword;
var swordImage;

var swordGroup;

var platform;
var platformImage;

var gameState;

var sound;

var door;
var doorImage;

var platformPoint;

var doorsGroup;

var platformDoor;
var platformDoorImage;

var platformPointGroup;

var invisibleBlock;

var invisibleBlockGroup;

var points = 0;

var invisibleBlockDoorGroup;
var invisibleBlockDoorGroup;

function preload() {
    backgroundImage = loadImage("./tower.png");
    playerImage = loadImage("./ghost-standing.png");
    swordImage = loadImage("./espada.png");
    playerJumpImage = loadImage("./ghost-jumping.png");
    platformImage = loadImage("./climber.png");
    doorImage = loadImage("./porta.png");
    platformDoorImage = loadImage("./chaoporta.jpg");
}

function setup() {
    createCanvas(600, 600);
    backgroundSprite = createSprite(300, 300);
    backgroundSprite.addImage("tower.png", backgroundImage);
    backgroundSprite.velocityY = 2;

    player = createSprite(300, 500);
    player.addImage("ghost-standing.png", playerImage);
    player.scale = 0.4;

    swordGroup = createGroup();
    doorsGroup = createGroup();
    platformPointGroup = createGroup();
    invisibleBlockGroup = createGroup();
    doorGroup = createGroup();
    invisibleBlockPointsGroup = createGroup();
    invisibleBlockDoorGroup = createGroup();
    invisibleBlockDoorGroup = createGroup();

    gameState = "start";
}

function draw() {
    background("gray");
    drawSprites();

    if (gameState == "start"){
        start();
    }

    if (gameState == "jogo") {
        jogo();
    }

    if (gameState == "end") {
        end();
    }

    if (platform) {
        player.collide(platform);
    }

    fill("#00CED1");
    textSize(20);
    text("pontos: " + points, 500, 120);
}

function spawnSword() {
    if (frameCount % 220 == 0) {
        sword = createSprite(random(100, 500), 1, 20, 20);
        sword.addImage("espada.png", swordImage);
        sword.velocityY = 4;
        sword.scale = 0.1;
        sword.lifetime = 800;
        swordGroup.add(sword);
    }
}

function spawnDoors() {
    if (frameCount % 333 == 0) {
        door = createSprite(random(100, 500), -20, 20, 20);
        door.addImage("porta.png", doorImage);
        door.velocityY = 2;
        door.scale = 0.2;
        door.lifetime = 800;
        doorGroup.add(door);

        door.depth = player.depth;
        player.depth += 1;

        invisibleBlockDoor = createSprite(door.x, -70, 40, 80);
        invisibleBlockDoor.shapeColor = "red";
        invisibleBlockDoor.visible = false;
        invisibleBlockDoor.velocityY = 2;
        invisibleBlockDoor.lifetime = 800;
        invisibleBlockDoorGroup.add(invisibleBlockDoor);
    }
}

function spawnPlatforms() {
    if (frameCount % 200 == 0) {
        platformPoint = createSprite(random(100, 500), 1, 20, 20);
        platformPoint.addImage("climber.png", platformImage);
        platformPoint.velocityY = 2;
        platformPoint.lifetime = 800;
        platformPointGroup.add(platformPoint);

        invisibleBlockPoints = createSprite(platformPoint.x, -130, 60, 180);
        invisibleBlockPoints.shapeColor = "blue";
        invisibleBlockPoints.lifetime = 800;
        invisibleBlockPoints.visible = false;
        invisibleBlockPoints.velocityY = 2;
        invisibleBlockPointsGroup.add(invisibleBlockPoints);

        invisibleBlock = createSprite(platformPoint.x, -110, 60, 100);
        invisibleBlock.shapeColor = "green";
        invisibleBlock.visible = false;
        invisibleBlock.lifetime = 800;
        invisibleBlock.velocityY = 2;
        invisibleBlockGroup.add(invisibleBlock);
    }
}

function start(){
    if (!platform) {
        platform = createSprite(300, 560);
        platform.addImage("climber.png", platformImage);
    }
    
    points = 0;
    player.y = 500;
    player.x = 300;
    backgroundSprite.velocityY = 0;
    
    fill("lime");
    textSize(20);
    text("clique Q para começar", 100, 100);
    text("*desvie das espadas para não perder pontos", 100, 170);
    text("*suba nas grades para ganhar pontos", 100, 240);
    text("*vá ate as porta para ganhar pontos", 100, 310);
    text("*se você ficar com pontos negativos perdera", 100, 380);

    if (keyDown("q")){
        if (platform) {
            platform.remove();
            platform = null;
        }
        gameState = "jogo";
    }
}

function jogo() {
    backgroundSprite.velocityY = 2;

    if (keyDown("a")) {
        player.x = player.x - 6;
        player.mirrorX(1);
    }
    if (keyDown("d")) {
        player.x = player.x + 6;
        player.mirrorX(-1);
    }
    if (keyDown("w")) {
        player.velocityY = -7;
    }

    player.velocityY = player.velocityY + 0.8;

    spawnSword();
    spawnPlatforms();
    spawnDoors();

    if (backgroundSprite.y >= 600) {
        backgroundSprite.y = 0;
    }

    // Verifica colisão com invisibleBlockPoints (ganha 10 pontos)
    for (var i = 0; i < invisibleBlockPointsGroup.length; i++) {
        if (player.isTouching(invisibleBlockPointsGroup[i])) {
            invisibleBlockPointsGroup[i].remove(); // Remove o bloco
            points += 10; // Adiciona 10 pontos
        }
    }

    // Verifica colisão com invisiblePointBlock (começa a colidir com a grade)
    for (var e = 0; e < invisibleBlockGroup.length; e = e + 1) {
        if (player.isTouching(invisibleBlockGroup[e])) {
            // Ativa a colisão do jogador com todos os sprites da grade (platformPointGroup)
            for (var i = 0; i < platformPointGroup.length; i = i + 1) {
                player.collide(platformPointGroup[i]);
            }
        }
    }

    // Verificação de colisão com blocos invisíveis de porta
    for (var e = 0; e < invisibleBlockDoorGroup.length; e = e + 1) {
        if (player.isTouching(invisibleBlockDoorGroup[e])) {
            invisibleBlockDoorGroup[e].destroy();
            points += 15; // Aumenta 15 pontos
        }
    }

    // jogador perde ponto ao encostar na espada
    for (var k = 0; k < swordGroup.length; k = k + 1) {
        if (player.isTouching(swordGroup[k])){
            swordGroup[k].destroy();
            points -= 10;
        }
    }

    // jogador perde ponto ao encostar no chão ou teto
    if (player.y > 600){
        gameState = "end";
    }

    if (points < 0){
        gameState = "end";
    }
}

function end() {
    // Função de fim de jogo
    backgroundSprite.velocityY = 0;
    doorGroup.destroyEach();
    platformPointGroup.destroyEach();
    swordGroup.destroyEach();
    invisibleBlockDoorGroup.destroyEach();
    invisibleBlockGroup.destroyEach();
    invisibleBlockPointsGroup.destroyEach();
    
    fill("red");
    textSize(30);
    text("você perdeu, clique SPACE para reiniciar", 50, 300);

    if (keyDown("space")){
        gameState = "start";
    }
}