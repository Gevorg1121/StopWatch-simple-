let seconds = 0;
let miliseconds = 0;
const APPEND_SECONDS = document.getElementById("seconds");
const APPEND_MILISECONDS = document.getElementById("miliseconds");
const BUTTON_START = document.getElementById("button-start");
const BUTTON_STOP = document.getElementById("button-stop");
const BUTTON_RESET = document.getElementById("button-reset");
let interval;

function startTimer() {
  miliseconds++;

  if(miliseconds < 10) {
    APPEND_MILISECONDS.innerHTML = "0" + miliseconds;
  } else {
    APPEND_MILISECONDS.innerHTML = miliseconds;
  }

  if(miliseconds > 99) {
    miliseconds = 0;
    APPEND_MILISECONDS.innerHTML = "0" + miliseconds;
    seconds++;
    if(seconds < 10) {
      APPEND_SECONDS.innerHTML = "0" + seconds;
    }
    else{
      APPEND_SECONDS.innerHTML = seconds;
    }
    console.log("Cet double If s'est effectué!")
  }
}

BUTTON_START.onclick = function() {
  if(interval != undefined) {
    window.clearInterval(interval);
  }

  interval = setInterval(startTimer, 10); 
}

BUTTON_STOP.onclick = function() {
  clearInterval(interval);
}

BUTTON_RESET.onclick = function() {
  clearInterval(interval)
  miliseconds = 0;
  seconds = 0;
  APPEND_MILISECONDS.innerHTML = "00"
  APPEND_SECONDS.innerHTML = "00"
}