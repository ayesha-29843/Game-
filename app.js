alert("Press these keys for Chris: A, W, D, S");
alert("Press these keys for Chun-Li: Left Arrow, Right Arrow, Up Arrow, Down Arrow");

var char1 = document.getElementById("char1");
var char2 = document.getElementById("char2");
var left = 0;
var right = 0;
function animateChar()
{
  // CHARACTER 1 CHRIS //
  if(event.key === "d" && left < 500){
    left +=10;
    char1.style.left = left +"px";
    char1.src = "images/chris-running.gif";
    setTimeout(() => {
      char1.src = "images/charis stand.gif";
    }, 1000)
   }
   if(event.key === "a" && left > 10){
left -=10;
    char1.style.left = left +"px";
    char1.style.transform = "scaleX(-1)";
    setTimeout(() =>{
      char1.style.transform = "scaleX(1)";
    },1000);
   }
   if(event.key === "w"){
    char1.src = "images/chris-roundhouse.gif";
    setTimeout(() =>{
char1.src = "images/charis stand.gif";
    },3500);
   }
   if(event.key === "s"){
    char1.src ="images/chris2002-st.gif";
    setTimeout(() =>{
char1.src = "images/charis stand.gif";
    },3500);
   }
  // CHARACTER 2 CHUN-LI //

  if(event.key === "ArrowLeft" && right < 500 ){
    right +=10;
    char2.style.right = right +"px";
    char2.src = "images/walk2.gif";
    setTimeout(() => {
      char2.src = "images/character 1.gif";
    }, 1000)
   }
   if(event.key === "ArrowRight" && right > 50){
right -=10;
    char2.style.right = right +"px";
    char2.src = "images/kicks.gif";
   char2.style.transform = "scaleX(-1)";
    setTimeout(() =>{
      char2.style.transform = "scaleX(1)";
      char2.src = "images/character 1.gif";
    },1500);
   }
   if(event.key === "ArrowUp"){
    char2.src = "images/punch2.gif";
    setTimeout(() =>{
char2.src = "images/character 1.gif";
    },3500);
   }
   if(event.key === "ArrowDown"){
    char2.src ="images/kicks.gif";
    setTimeout(() =>{
char2.src = "images/character 1.gif";
    },3500);
   }
}

window.onkeydown = animateChar;

