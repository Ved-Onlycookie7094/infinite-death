var wall1, wall2, wall3, wall4, wall5, wall6, wall7, wall8, wall9, wall10, wall11, wall12
var player, enemy1, enemy2, enemy3, enemy4
var death
var dieSound 

// to ready all sounds, images, animation for game
function preload(){
  dieSound = loadSound("death.mp3");
}

// runs once
function setup(){
  wall1=createSprite(200,100,200,4);
  wall1.shapeColor="red";

  wall2=createSprite(200,250,200,4);
  wall2.shapeColor="red";

  wall3=createSprite(50,175,4,50);
  wall3.shapeColor="red";

  wall4=createSprite(350,175,4,50);
  wall4.shapeColor="red";

  wall5=createSprite(300,125,4,50);
  wall5.shapeColor="red";

  wall6=createSprite(100,125,4,50);
  wall6.shapeColor="red";

  wall7=createSprite(100,225,4,50);
  wall7.shapeColor="red";

  wall8=createSprite(75,150,50,4);
  wall8.shapeColor="red";

  wall9=createSprite(75,200,50,4);
  wall9.shapeColor="red";

  wall10=createSprite(325,150,50,4);
  wall10.shapeColor="red";

  wall11=createSprite(300,225,4,50);
  wall11.shapeColor="red";

  wall12=createSprite(325,200,50,4);
  wall12.shapeColor="red";

  player1=createSprite(75,175,15,15);
  player1.shapeColor="blue";

  enemy1=createSprite(125,175,12,12);
  enemy1.shapeColor="red";
  
  enemy2=createSprite(175,175,12,12);
  enemy2.shapeColor="red";
  
  enemy3=createSprite(225,175,12,12);
  enemy3.shapeColor="red";
  
  enemy4=createSprite(275,175,12,12);
  enemy4.shapeColor="red";

  enemy1.velocityY=-7;
  enemy2.velocityY=7;
  enemy3.velocityY=-7;
  enemy4.velocityY=7;



  death=0;

}





// runs again and again
function draw() {
  background("black");
  drawSprites();  
  
    
  enemy1.bounceOff(wall1);  
  enemy1.bounceOff(wall2);
  enemy2.bounceOff(wall2);  
  enemy2.bounceOff(wall1);
  enemy3.bounceOff(wall1);  
  enemy3.bounceOff(wall2);
  enemy4.bounceOff(wall2); 
  enemy4.bounceOff(wall1);  
   
  if(keyDown( "left")){
    player1.x=player1.x-2;  
  } 
  if(keyDown( "right")){
    player1.x=player1.x+2;  
  } 
  textSize(30);
  fill("red");
  text("DEATH:"+death ,155,30); 
  if(player1.isTouching(enemy1)||player1.isTouching(enemy2)||player1.isTouching(enemy3)||player1.isTouching(enemy4)){
    death=death+1;  
    player1.x=75;
    dieSound.play();
  } 
  if(player1.x>320){
    textSize(30);
    fill("red");
    text("you win",130,305);
  }
  







}
