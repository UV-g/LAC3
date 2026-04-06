window.onload = function () {
    var seconds = 00;
    var miliseconds = 00;
    var appendMiliseconds = document.getElementById("miliseconds");
    var appendSeconds = document.getElementById("seconds");
    var buttonStart = document.getElementById("button-start");
    var buttonStop = document.getElementById("button-stop");
    var buttonReset = document.getElementById("button-Reset");
    var Interval;
    buttonStart.onclick = function() {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 100);
    }
    buttonStop.onclick = function () {
        clearInterval(Interval);
    }
    buttonReset.onclick = function () {
        clearInterval(Interval);
        miliseconds = "00";
        seconds = "00";
        appendmiliseconds.innerHTML = miliseconds;
        appendSeconds.innerHTML = seconds;
    }
    

    function startTimer() {
        miliseconds++;
        if (miliseconds <= 9) {
        appendMiliseconds.innerHTML = "0" + miliseconds;
        }
        if (miliseconds > 9) {
        appendMiliseconds.innerHTML = miliseconds;
        }
        if (miliseconds > 99) {
        seconds++;
        appendSeconds.innerHTML = seconds;
        miliseconds = 0;
        appendMiliseconds.innerHTML = "00";
        }
        if (seconds > 9 ) {
        appendSeconds.innerHTML = seconds;
        }
    }
}