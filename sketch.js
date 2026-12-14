 var intro;

 var isFalling;
 var isPlummeting;
 var isLeft;
 var isRight;

 var gameChar_x;
 var gameChar_y;
 var floorPos_y;
 var cameraPosX;

 var backgroundTime;

 var house;
 var bound;
 var treeX;
 var mountains;
 var clouds;

 var collectables;
 var canyons;

 var score;
 var lives;

 var jumpSound;
 var walkSound;
 var pickupSound;
 var backgroundSound;
 var winSound;
 var lossSound;
 var fallSound;
 var img;
 
 function preload(){

    soundFormats("mp3", "wav");

    backgroundSound = loadSound("assets/bgsound.mp3");
    jumpSound = loadSound("assets/boing.mp3");
    walkSound = loadSound("assets/walksound.mp3");
    pickupSound = loadSound("assets/pop.mp3");
    winSound = loadSound("assets/win.mp3");
    lossSound = loadSound("assets/lose.mp3");
    fallSound = loadSound("assets/fall.mp3");

    jumpSound.setVolume(0.02);
    backgroundSound.setVolume(0.3);
    walkSound.setVolume(0.2);
    pickupSound.setVolume(0.5);
    lossSound.setVolume(0.3);
    fallSound.setVolume(0.3);

    img = loadImage("assets/intro.png");
}

 function setup(){

    intro = true;

    createCanvas(1024, 576);
    floorPos_y = height * 3 / 4;
    lives = 3;
    score = 0;

    collectables =[];
    for (var i = 0;i < 10;i++){
        collectables.push({posX: round(random(500, 4500)), posY: 350, isFound: false, });	//populate collectables array
    }

    startGame();																			

    backgroundTime = gameChar_x;															//initializing time for day-night in background
}
 
 function draw(){
    cameraPosX = gameChar_x - width / 3;													//offsetting camera for better visibility

    if (gameChar_x > backgroundTime)														//adjusting day-night based on player movement
        {
        backgroundTime = gameChar_x;
    }

    background(100 - backgroundTime * 0.03, 155 - backgroundTime * 0.04, 255 - backgroundTime * 0.06); //drawing sky
    drawGround();																			//drawing ground
    drawStars();																			//drawing stars in sky

    push();
    translate(-cameraPosX, 0);																//translate and push for camera movement

    drawClouds();																			//drawing clouds
    drawMountains();																		//drawing mountiains
    drawTrees();																			//drawing trees
    drawBounds();																			//drawing map bounds
    checkBounds();																			//checking map bounds
    drawHouse();																			//drawing house/end
    checkPlayerDie();																		//checking for player falling below map and restarting

    for (var i = 0;i < canyons.length;i++) 													//drawing and checking for obstacle interaction
        {
        drawCanyon(canyons[i]);
        checkCanyon(canyons[i]);
    }
	
    if (house.isReached == false)															//checking for win condition
	{														
        checkHouse();
    }

    for (var i = 0;i < collectables.length;i++)												 //drawing and checking for collectable interaction
        {
        if (collectables[i].isFound == false){
            drawCollectable(collectables[i]);
            checkCollectable(collectables[i]);
        }
    }

	//draw code for character states//
    strokeWeight(1);																		
    if (isLeft && isFalling)																//jumping left
        {
        fill(180, 10, 10);
        stroke(60);
        ellipse(gameChar_x, gameChar_y - 30, 30, 40);//body
        fill(180);
        stroke(60);
        arc(gameChar_x + 5, gameChar_y - 7, 15, 15, PI, 0, CHORD);//backLeg
        arc(gameChar_x, gameChar_y - 30, 30, 40, 0, PI, CHORD);//shirt
        arc(gameChar_x - 5, gameChar_y - 7, 15, 15, PI, 0, CHORD);//frontLeg
        ellipse(gameChar_x, gameChar_y - 50, 30, 30);//head
        fill(255);
        ellipse(gameChar_x - 7, gameChar_y - 50, 12, 10);//eye
        fill(180);
        ellipse(gameChar_x - 12, gameChar_y - 65, 10, 10);//hand
    }
    else if (isRight && isFalling) 															//jumping right
        {
        fill(180, 10, 10);
        stroke(60);
        ellipse(gameChar_x, gameChar_y - 30, 30, 40);//body
        fill(180);
        stroke(60);
        arc(gameChar_x - 5, gameChar_y - 7, 15, 15, PI, 0, CHORD);//backLeg
        arc(gameChar_x, gameChar_y - 30, 30, 40, 0, PI, CHORD);//shirt
        arc(gameChar_x + 5, gameChar_y - 7, 15, 15, PI, 0, CHORD);//frontLeg
        ellipse(gameChar_x, gameChar_y - 50, 30, 30);//head
        fill(255);
        ellipse(gameChar_x + 7, gameChar_y - 50, 12, 10);//eye
        fill(180);
        ellipse(gameChar_x + 12, gameChar_y - 65, 10, 10);//hand
    }
    else if (isLeft) 																		//walking left
        {
        fill(180, 10, 10);
        stroke(60);
        ellipse(gameChar_x, gameChar_y - 30, 30, 50); //body
        fill(180);
        stroke(60);
        arc(gameChar_x + 5, gameChar_y - 2, 15, 15, PI, 0, CHORD); //backLeg
        arc(gameChar_x, gameChar_y - 30, 30, 50, 0, PI, CHORD); //shirt
        arc(gameChar_x - 5, gameChar_y - 2, 15, 15, PI, 0, CHORD); //frontLeg
        ellipse(gameChar_x, gameChar_y - 28, 10, 10); //hand
        ellipse(gameChar_x, gameChar_y - 50, 30, 30); //head
        fill(255);
        arc(gameChar_x - 7, gameChar_y - 50, 15, 10, 0, PI, CHORD); //eye
    }
    else if (isRight) 																		//walking right
        {
        fill(180, 10, 10);
        stroke(60);
        ellipse(gameChar_x, gameChar_y - 30, 30, 50); //body
        fill(180);
        stroke(60);
        arc(gameChar_x - 5, gameChar_y - 2, 15, 15, PI, 0, CHORD); //backLeg
        arc(gameChar_x, gameChar_y - 30, 30, 50, 0, PI, CHORD); //shirt
        arc(gameChar_x + 5, gameChar_y - 2, 15, 15, PI, 0, CHORD); //frontLeg
        ellipse(gameChar_x, gameChar_y - 28, 10, 10); //hand
        ellipse(gameChar_x, gameChar_y - 50, 30, 30); //head
        fill(255);
        arc(gameChar_x + 7, gameChar_y - 50, 15, 10, 0, PI, CHORD); //eye
    }
    else if (isFalling || isPlummeting) 													//jumping straight or falling in a canyon
        {
        fill(180, 10, 10);
        stroke(60);
        ellipse(gameChar_x, gameChar_y - 30, 35, 40);//body
        fill(180);
        stroke(60);
        arc(gameChar_x, gameChar_y - 30, 35, 40, 0, PI, CHORD);//shirt
        ellipse(gameChar_x - 17, gameChar_y - 65, 10, 10);
        ellipse(gameChar_x + 17, gameChar_y - 65, 10, 10);//hands		
        ellipse(gameChar_x, gameChar_y - 50, 30, 30);//face
        arc(gameChar_x - 9, gameChar_y - 7, 15, 15, PI, 0, CHORD);//feet
        arc(gameChar_x + 9, gameChar_y - 7, 15, 15, PI, 0, CHORD);
        fill(255);
        ellipse(gameChar_x - 7, gameChar_y - 50, 10, 10);//eyes
        ellipse(gameChar_x + 7, gameChar_y - 50, 10, 10);
    }
    else 																					//neutral state
        {
        fill(180, 10, 10);
        stroke(60);
        ellipse(gameChar_x, gameChar_y - 30, 35, 50); //body
        fill(180);
        stroke(60);
        arc(gameChar_x, gameChar_y - 30, 35, 50, 0, PI, CHORD); //shirt
        arc(gameChar_x - 9, gameChar_y - 2, 15, 15, PI, 0, CHORD); //feet
        arc(gameChar_x + 9, gameChar_y - 2, 15, 15, PI, 0, CHORD);
        ellipse(gameChar_x - 19, gameChar_y - 32, 10, 10); //hands	
        ellipse(gameChar_x + 19, gameChar_y - 32, 10, 10);
        ellipse(gameChar_x, gameChar_y - 50, 35, 35); //face
        fill(255);
        arc(gameChar_x - 7, gameChar_y - 50, 10, 10, 0, PI, CHORD); //eyes
        arc(gameChar_x + 7, gameChar_y - 50, 10, 10, 0, PI, CHORD);
    }

    pop(); 																					//pop for camera momevement

    stroke(80);
    strokeWeight(3);
    fill(255, 255, 255, 195);
    rect(40, 14, 240, 48);
    rect(290, 14, 152, 48);																	//container for trackers

    textAlign(LEFT);
    stroke(0);
    textSize(32);
    strokeWeight(0.5);
    fill(255, 0, 0);
    text("Balloons: " + score + "/" + collectables.length, 50, 50);							//score tracker

    drawHeart();																			//life tracker	

    if (lives < 1) 																			//check and text for game over
        {
        strokeWeight(3);
        stroke(80);
        fill(255, 255, 255, 205);
        rect(200, 200, 630, 155);
        fill(255, 0, 0);
        textAlign(CENTER);
        textSize(100);
        text("GAME OVER", width / 2, height / 2);
        textSize(40);
        text("Press Ctrl + R to Try Again", width / 2, height / 1.7);
    }

    if (bound.isReached == true) 															//check and text for boundary interaction
        {
        stroke(80);
        strokeWeight(2);
        textSize(30);
        textAlign(CENTER);
        fill(255, 204, 0);
        text("I should head home...", width / 3, gameChar_y - 80);
    }

    if ((dist(gameChar_x, gameChar_y, house.posX + 175, floorPos_y) < 30) && (score != collectables.length)) //check and text for end reached without all collectables
        {
        stroke(80);
        strokeWeight(2);
        textSize(30);
        textAlign(CENTER);
        fill(255, 204, 0);
        text("I should get the rest of my balloons...", width / 3, gameChar_y - 80);
    }

    if (house.isReached == true) 															//check and text for win condition
        {
        strokeWeight(3);
        stroke(80);
        fill(255, 255, 255, 205);
        rect(200, 200, 630, 155);
        fill(0, 255, 0);
        textAlign(CENTER);
        textSize(100);
        text("VICTORY", width / 2, height / 2);
        textSize(40);
        text("Press Ctrl + R to Play Again", width / 2, height / 1.7);
    }

    if (isLeft == false && isRight == false) 												//termination of movement sound
        {
        walkSound.stop();
    }

    //if statements for character interaction//
    if (isPlummeting == true){
        gameChar_y += 10;
    }
    if (isLeft){
        if (isPlummeting == false){
            gameChar_x -= 5;
        }
    }
    if (isRight){
        if (isPlummeting == false){
            gameChar_x += 5;
        }
    }
    if (gameChar_y < floorPos_y){
        gameChar_y += 4;
        isFalling = true;
    }
    else {
        isFalling = false;
    }
    introCheck();																		//check for first time game start and drawing start screen
}
 
 function keyPressed(){
    if (intro == false){
        if ((house.isReached == false) && (lives > 0)){
            if (keyCode == 65){
                if (isPlummeting == false){
                    isLeft = true;
                    walkSound.loop();
                }
            }
            if (keyCode == 68){
                if (isPlummeting == false){
                    isRight = true;
                    walkSound.loop();
                }
            }
            if (keyCode == 87){
                if (isFalling == false && isPlummeting == false){
                    gameChar_y -= 120;
                    isFalling = true;
                    jumpSound.play();
                }
            }
        }
    }
    else {
        if (keyCode == 32){
            intro = false;
        }
    }
}
 
 function keyReleased(){
    if (keyCode == 65){
        isLeft = false;
    }
    if (keyCode == 68){
        isRight = false;
    }
}
 
 function drawClouds(){
    for (var i = 0;i < clouds.length;i++){
        fill(255);
        stroke(155);
        ellipse(clouds[i].posX - gameChar_x * 0.06, floorPos_y - 342, clouds[i].stretchX, clouds[i].stretchY);
        ellipse(clouds[i].posX + 80 - gameChar_x * 0.06, floorPos_y - 347, clouds[i].stretchX, clouds[i].stretchY - 20);
        ellipse(clouds[i].posX - 80 - gameChar_x * 0.06, floorPos_y - 347, clouds[i].stretchX, clouds[i].stretchY - 20);
        noStroke();
        ellipse(clouds[i].posX - gameChar_x * 0.06, floorPos_y - 342, clouds[i].stretchX - 5, clouds[i].stretchY - 2);
    }
}
 
 function drawMountains(){
    for (var i = 0;i < mountains.length;i++){
        stroke(80, 60, 60);
        fill(90, 75, 65);
        triangle(mountains[i].posX, floorPos_y, mountains[i].posX + width / 4, floorPos_y - 300, mountains[i].posX + mountains[i].width, floorPos_y);
        triangle(mountains[i].posX - 220, floorPos_y, mountains[i].posX - 220 + width / 7, floorPos_y - 300, mountains[i].posX - 220 + mountains[i].width, floorPos_y);
    }
}
 
 function drawTrees(){
    for (var i = 0;i < treeX.length;i++){
        stroke(60, 20, 20);
        fill(90, 40, 40);
        rect(treeX[i], floorPos_y - 1, 40, - 80);
        fill(40, 180, 30);
        stroke(50, 135, 30);
        beginShape();
        vertex(treeX[i] - 30, floorPos_y - 50);
        vertex(treeX[i] + 70, floorPos_y - 50);
        vertex(treeX[i] + 52, floorPos_y - 80);
        vertex(treeX[i] + 70, floorPos_y - 80);
        vertex(treeX[i] + 20, floorPos_y - 140);
        vertex(treeX[i] - 30, floorPos_y - 80);
        vertex(treeX[i] - 12, floorPos_y - 80);
        vertex(treeX[i] - 30, floorPos_y - 50);
        endShape();
    }
}
 
 function drawCollectable(tCollectable){
    if (tCollectable.isFound == false){
        fill(195, 0, 0);
        strokeWeight(1);
        stroke(0);
        rect(tCollectable.posX - 8, tCollectable.posY + 28, 10, 10, 3.5);
        ellipse(tCollectable.posX, tCollectable.posY, 50, 56);
        fill(100, 155, 255);
        noStroke();
        fill(195, 0, 0);
        stroke(0);
        ellipse(tCollectable.posX, tCollectable.posY - 3, 50, 50);
        noStroke();
        ellipse(tCollectable.posX, tCollectable.posY + 0.1, 48, 56);
        fill(255);
        arc(tCollectable.posX, tCollectable.posY - 12, 30, 20, 4.5, 6, PIE);
        fill(195, 0, 0);
        arc(tCollectable.posX, tCollectable.posY - 10, 30, 20, 4.5, 6, PIE);
    }
}
 
 function checkCollectable(tCollectable){
    if (dist(gameChar_x, gameChar_y, tCollectable.posX, tCollectable.posY) < 50) //found check for collectabe
        {
        pickupSound.play();
        tCollectable.isFound = true;
        score++;
    }
}
 
 function drawCanyon(tCanyon){
    stroke(53, 27, 5);
    fill(84, 42, 9);
    ellipse(tCanyon.posX + 5, floorPos_y + 135, 50, 30);
    ellipse(tCanyon.posX, floorPos_y + 114, 28, 36);
    ellipse(tCanyon.posX + 5, floorPos_y + 87, 40, 32);
    ellipse(tCanyon.posX + 8, floorPos_y + 68, 50, 40);
    ellipse(tCanyon.posX + 8, floorPos_y + 42, 50, 40);
    ellipse(tCanyon.posX + 5, floorPos_y + 25, 50, 30);
    ellipse(tCanyon.posX, floorPos_y + 8, 28, 16);
    ellipse(tCanyon.posX + tCanyon.width, floorPos_y + 135, 50, 30);
    ellipse(tCanyon.posX + tCanyon.width, floorPos_y + 114, 28, 36);
    ellipse(tCanyon.posX + tCanyon.width, floorPos_y + 88, 50, 40);
    ellipse(tCanyon.posX + tCanyon.width - 8, floorPos_y + 62, 50, 40);
    ellipse(tCanyon.posX + tCanyon.width - 15, floorPos_y + 42, 50, 35);
    ellipse(tCanyon.posX + tCanyon.width, floorPos_y + 25, 45, 25);
    ellipse(tCanyon.posX + tCanyon.width - 4, floorPos_y + 7.5, 29, 15);
    noStroke();
    fill(84, 42, 9);
    rect(tCanyon.posX + tCanyon.width / 100, floorPos_y, tCanyon.width / 2, 42);
    rect(tCanyon.posX + tCanyon.width / 15, floorPos_y + 40, tCanyon.width / 2, 50);
    rect(tCanyon.posX + tCanyon.width / 25, floorPos_y + 90, tCanyon.width / 2, 60);
    rect(tCanyon.posX + tCanyon.width / 50, floorPos_y + 95, tCanyon.width / 4, 60);
    rect(tCanyon.posX + tCanyon.width / 2, floorPos_y, tCanyon.width / 2.1, 45);
    rect(tCanyon.posX + tCanyon.width / 2, floorPos_y + 45, tCanyon.width / 2.5, 48);
    rect(tCanyon.posX + tCanyon.width / 2, floorPos_y + 93, tCanyon.width / 2, 60);
    rect(tCanyon.posX - 2, floorPos_y - 1, tCanyon.width, 5);
    stroke(53, 27, 5);
    arc(tCanyon.posX + tCanyon.width / 2, floorPos_y + 16, 50, 15, 0, PI, OPEN);
    arc(tCanyon.posX + tCanyon.width / 2, floorPos_y + 37, 50, 12, 0, PI, OPEN);
    arc(tCanyon.posX + tCanyon.width / 2, floorPos_y + 60, 40, 12, 0, PI, OPEN);
    arc(tCanyon.posX + tCanyon.width / 2, floorPos_y + 80, 60, 12, 0, PI, OPEN);
    arc(tCanyon.posX + tCanyon.width / 2, floorPos_y + 110, 40, 8, 0, PI, OPEN);
    arc(tCanyon.posX + tCanyon.width / 2, floorPos_y + 130, 60, 12, 0, PI, OPEN);
    strokeWeight(3);
    fill(100);
    stroke(60);
    rect(tCanyon.posX - 75, floorPos_y - 40, 10, 50);
    fill(255, 204, 0);
    stroke(45);
    triangle(tCanyon.posX - 90, floorPos_y - 40, tCanyon.posX - 70, floorPos_y - 70, tCanyon.posX - 50, floorPos_y - 40);
    fill(255);
    textSize(20);
    textAlign(LEFT);
    text( "!", tCanyon.posX - 73, floorPos_y - 44);
}
 
 function checkCanyon(tCanyon)    {
    if ((gameChar_x - 8 > tCanyon.posX + 2) && (gameChar_x + 8 < tCanyon.posX + tCanyon.width) && (gameChar_y >= floorPos_y)){
        isPlummeting = true;
        isLeft = false;
        isRight = false;
    }
}
 
 function drawHouse(){
    if (house.isReached == false){
        stroke(65);
        fill(253, 251, 212);
        rect(house.posX, 272, 350, 158);//main
        fill(228, 208, 10);
        rect(house.posX + 40, 312, 70, 90);
        line(house.posX + 75, 312, house.posX + 75, 402);
        line(house.posX + 40, 357, house.posX + 110, 357);
        rect(house.posX + 240, 312, 70, 90);
        line(house.posX + 275, 312, house.posX + 275, 402);
        line(house.posX + 240, 357, house.posX + 310, 357);//windows
        fill(255, 114, 53);
        rect(house.posX, 408, 350, 24);//skirt
        fill(112, 66, 20);
        rect(house.posX + 145, 352, 60, 80);//door
        fill(197, 175, 61);
        ellipse(house.posX + 155, 398, 10, 10);//knob
        fill(195, 14, 12);
        triangle(house.posX - 50, 292, house.posX + 175, 200, house.posX + 400, 292);//roof
        noStroke();
        fill(228, 208, 10, 80);
        beginShape();
        vertex(house.posX + 40, 312);
        vertex(house.posX - 40, floorPos_y + 5);
        vertex(house.posX + 150, floorPos_y + 5);
        vertex(house.posX + 110, 312);
        vertex(house.posX + 40, 312);
        endShape();
        beginShape();
        vertex(house.posX + 240, 312);
        vertex(house.posX + 200, floorPos_y + 5);
        vertex(house.posX + 390, floorPos_y + 5);
        vertex(house.posX + 310, 312);
        vertex(house.posX + 240, 312);
        endShape();//lights
    }
    else {
        stroke(65);
        fill(253, 251, 212);
        rect(house.posX, 272, 350, 158);//main
        fill(228, 208, 10);
        rect(house.posX + 40, 312, 70, 90);
        line(house.posX + 75, 312, house.posX + 75, 402);
        line(house.posX + 40, 357, house.posX + 110, 357);
        rect(house.posX + 240, 312, 70, 90);
        line(house.posX + 275, 312, house.posX + 275, 402);
        line(house.posX + 240, 357, house.posX + 310, 357);//windows
        fill(255, 114, 53);
        rect(house.posX, 408, 350, 24);//skirt
        fill(228, 208, 10);
        rect(house.posX + 145, 352, 60, 80);
        fill(112, 66, 20);
        beginShape();
        vertex(house.posX + 205, 352);
        vertex(house.posX + 205, 432);
        vertex(house.posX + 152, 429);
        vertex(house.posX + 152, 356);
        vertex(house.posX + 205, 352);//door
        endShape();
        fill(197, 175, 61);
        ellipse(house.posX + 160, 400, 9, 10);//knob
        fill(195, 14, 12);
        triangle(house.posX - 50, 292, house.posX + 175, 200, house.posX + 400, 292);//roof
        noStroke();
        fill(228, 208, 10, 80);
        beginShape();
        vertex(house.posX + 40, 312);
        vertex(house.posX - 40, floorPos_y + 5);
        vertex(house.posX + 150, floorPos_y + 5);
        vertex(house.posX + 110, 312);
        vertex(house.posX + 40, 312);
        endShape();
        beginShape();
        vertex(house.posX + 240, 312);
        vertex(house.posX + 200, floorPos_y + 5);
        vertex(house.posX + 390, floorPos_y + 5);
        vertex(house.posX + 310, 312);
        vertex(house.posX + 240, 312);
        endShape();
        beginShape();
        vertex(house.posX + 145, 352);
        vertex(house.posX + 135, floorPos_y + 5);
        vertex(house.posX + 210, floorPos_y + 5);
        vertex(house.posX + 180, 352);
        vertex(house.posX + 145, 352);
        endShape();
    }
}
 
 function checkHouse(){
    if ((dist(gameChar_x, gameChar_y, house.posX + 175, floorPos_y) < 30) && score == collectables.length){
        house.isReached = true;
        isRight = false;
        isLeft = false;
        winSound.play();
    }
}
 
 function drawStars(){
    strokeWeight(3);
    stroke(255, 255, 255, 0 + backgroundTime * 0.05);
    point(120 - gameChar_x * 0.02, 140);
    point(500 - gameChar_x * 0.02, 240);
    point(800 - gameChar_x * 0.02, 310);
    point(920 - gameChar_x * 0.02, 200);
    point(300 - gameChar_x * 0.02, 290);
    point(660 - gameChar_x * 0.02, 110);
    point(220 - gameChar_x * 0.02, 160);
    point(950 - gameChar_x * 0.02, 290);
    point(160 - gameChar_x * 0.02, 110);
    point(720 - gameChar_x * 0.02, 160);
    point(220 - gameChar_x * 0.02, 260);
    point(1050 - gameChar_x * 0.02, 390);
    point(160 - gameChar_x * 0.02, 80);
    point(1020 - gameChar_x * 0.02, 120);
}
 
 function checkPlayerDie(){
    if (gameChar_y > height){
        if (lives > 0){
            if (434 < gameChar_y < floorPos_y){
                fallSound.play();
            }
            lives -= 1;
            if (lives != 0){
                backgroundSound.stop();
                startGame();
            }
            else {
                fallSound.stop();
                lossSound.play();
            }
        }
    }
}
 
 function drawBounds(){
    stroke(60, 20, 20);
    fill(90, 40, 40);
    rect(bound.posX_1, floorPos_y + 10, bound.width, - 160);
    fill(40, 180, 30);
    stroke(50, 135, 30);
    beginShape();
    vertex(bound.posX_1 - 30, floorPos_y - 100);
    vertex(bound.posX_1 + bound.width + 30, floorPos_y - 100);
    vertex(bound.posX_1 + bound.width + 6, floorPos_y - 130);
    vertex(bound.posX_1 + bound.width + 30, floorPos_y - 130);
    vertex(bound.posX_1 + bound.width / 2, floorPos_y - 210);
    vertex(bound.posX_1 - 30, floorPos_y - 130);
    vertex(bound.posX_1 - 6, floorPos_y - 130);
    vertex(bound.posX_1 - 30, floorPos_y - 100);
    endShape();
    stroke(60, 20, 20);
    fill(90, 40, 40);
    rect(bound.posX_2, floorPos_y + 10, bound.width, - 160);
    fill(40, 180, 30);
    stroke(50, 135, 30);
    beginShape();
    vertex(bound.posX_2 - 30, floorPos_y - 100);
    vertex(bound.posX_2 + bound.width + 30, floorPos_y - 100);
    vertex(bound.posX_2 + bound.width + 6, floorPos_y - 130);
    vertex(bound.posX_2 + bound.width + 30, floorPos_y - 130);
    vertex(bound.posX_2 + bound.width / 2, floorPos_y - 210);
    vertex(bound.posX_2 - 30, floorPos_y - 130);
    vertex(bound.posX_2 - 6, floorPos_y - 130);
    vertex(bound.posX_2 - 30, floorPos_y - 100);
    endShape();
}
 
 function checkBounds(){
    if (dist(gameChar_x, floorPos_y, bound.posX_1 + bound.width, floorPos_y) < 30){
        isLeft = false;
        bound.isReached = true;
    }
    else {
        bound.isReached = false;
    }
    if (dist(gameChar_x, floorPos_y, bound.posX_2, floorPos_y) < 30){
        isRight = false;
        bound.isReached = true;
    }
}
 
 function startGame(){
    isFalling = false;
    isPlummeting = false;
    isLeft = false;
    isRight = false;

    gameChar_y = floorPos_y;
    gameChar_x = 0;
    cameraPosX = 0;

    backgroundSound.loop();

    clouds =[];
    for (var i = 0;i < 5;i++){
        var j = map(i, 0, 5, - 800, 6100);
        clouds.push({
		posX: j + random(( - 25, 25)), 
		stretchX: 200, 
		stretchY: 150 
		});
    }

    mountains =[];
    for (var i = 0;i < 11;i++){
        var j = map(i, 0, 11, - 800, 5000);
        mountains.push({
		posX: j + random(( - 25, 25)),
		width: 400 
		});
    }

    treeX =[];
    for (var i = 0;i < 90;i++){
        var j = map(i, 0, 80, - 800, 4600);
        treeX.push(j + random( - 25, 25));
    }
    for (var i = 0;i < 14;i++){
        var j = map(i, 0, 14, 6000, 7000);
        treeX.push(j + random( - 25, 25));
    }

    canyons =[];
    for (var i = 0;i < 7;i++){
        var j = map(i, 0, 7, 420, 5050);
        canyons.push({
		posX: j + random( - 65, 65),
		width: round(random(105, 152))
		});
    }

    house = {
		posX: 5500, 
		isReached: false 
		};

    bound = {
		posX_1: - 450,
		posX_2: 6000,
		width: 60,
		isReached: false 
		};
}
 
 function drawGround(){
    fill(0, 155, 0);
    stroke(10, 120, 30);
    strokeWeight(2);
    rect(0, floorPos_y, width, height - floorPos_y);
    noStroke();
    fill(129, 69, 19);
    rect(0, floorPos_y + 30, width, height - floorPos_y);
    stroke(0);
}
 
 function drawHeart(){
    for (var i = 0;i < lives;i++){
        stroke(0);
        strokeWeight(1);
        fill(255, 0, 0);
        beginShape();
        vertex(300 + i * 50, 40);
        vertex(300 + 31.82 / 2 + i * 50, 40 - 31.82 / 2);
        vertex(300 + 31.82 + i * 50, 40);
        vertex(300 + 31.82 / 2 + i * 50, 40 + 31.82 / 2);
        vertex(300 + i * 50, 40);
        endShape();
        ellipse(300 + 31.82 / 4 + i * 50, 40 - 31.82 / 4, 22.5, 22.5);
        ellipse(300 + 31.82 / 4 + 31.82 / 2 + i * 50, 40 - 31.82 / 4, 22.5, 22.5);
        noStroke();
        fill(255, 0, 0);
        beginShape();
        vertex(300 + i * 50 - 0.7, 38.5);
        vertex(300 + 31.82 / 2 + i * 50 - 1, 39.5 - 31.82 / 2);
        vertex(300 + 31.82 / 2 + i * 50, 40.5 - 31.82 / 2);
        vertex(300 + 31.82 / 2 + i * 50 + 1, 39.5 - 31.82 / 2);
        vertex(300 + 31.82 + i * 50 + 0.7, 38.5);
        vertex(300 + 31.82 / 2 + i * 50, 39.5 + 31.82 / 2);
        vertex(300 + i * 50 - 0.7, 38.5);
        endShape();
    }
}
 
 function introCheck(){
    if (intro == true){
        fill(255, 255, 255, 180);
        stroke(80);
        strokeWeight(3);
        rect(100, 80, width - 200, height - 100);
        image(img, 100, 80, width - 200, height - 100);
    }
}
 