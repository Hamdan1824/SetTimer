let inputDisplay = document.getElementById("input");
let timerDisplay = document.getElementById("timer");
let timerLeft = Number(inputDisplay.value) * 60 || 25 * 60;
let timer;

function updateDisplay() {
    let minutes = Math.floor(timerLeft / 60);
    let seconds = Math.floor(timerLeft % 60);

    timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

}
updateDisplay();

function setTimer(){
    timerLeft = Number(inputDisplay.value) * 60 || 25 * 60;
    updateDisplay();
}
function startTimer(){
    if(!timer){
    timer = setInterval(function(){
        if(timerLeft > 0){
            timerLeft--;
            updateDisplay();
        }
        else{
            clearInterval(timer);
            timer = null;
        }
    },1000)
}
}

function stopTimer(){
    clearInterval(timer);
    timer = null;
}

function resetTimer(){
    stopTimer();
    timerLeft = Number(inputDisplay.value) * 60 ;
    updateDisplay();
}

function longTimer(){
    stopTimer();
    timerLeft = 15*60;
    updateDisplay();
}
function shortTimer(){
    stopTimer();
    timerLeft = 5*60;
    updateDisplay();
}