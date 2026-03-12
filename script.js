let time = 1500;
let timer;
let running = false;
let totalFocus = 0;

function updateDisplay(){
let minutes = Math.floor(time / 60);
let seconds = time % 60;

document.getElementById("time").innerText =
minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

function startTimer(){

if(!running){

running = true;

timer = setInterval(function(){

if(time > 0){

time--;
updateDisplay();

let progress = ((1500 - time)/1500)*100;
document.getElementById("progress").style.width = progress + "%";

}else{

clearInterval(timer);

totalFocus += 25;

document.getElementById("focusTime").innerText = totalFocus;

document.getElementById("message").innerText =
"Great! Time for a break.";

running = false;

}

},1000);

}

}

function pauseTimer(){
clearInterval(timer);
running = false;
}

function resetTimer(){

clearInterval(timer);

time = 1500;

updateDisplay();

document.getElementById("progress").style.width = "0%";

running = false;

}