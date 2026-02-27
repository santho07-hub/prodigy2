let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let isRunning = false;

function start() {
    if (isRunning) return;

    isRunning = true;
    timer = setInterval(function () {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        document.getElementById("display").textContent =
            formatTime(hours) + ":" +
            formatTime(minutes) + ":" +
            formatTime(seconds);

    }, 1000);
}

function pause() {
    clearInterval(timer);
    isRunning = false;
}

function reset() {
    clearInterval(timer);
    seconds = 0;
    minutes = 0;
    hours = 0;
    isRunning = false;

    document.getElementById("display").textContent = "00:00:00";
}

function formatTime(time) {
    return time < 10 ? "0" + time : time;
}