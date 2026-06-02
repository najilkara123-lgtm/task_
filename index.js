let count = 0;
let timer = null;

function updateDisplay() {
    document.getElementById("count").innerText = count;
}

function startCounter() {
    if (!timer) {
        timer = setInterval(() => {
            count++;
            updateDisplay();
        }, 1000);
    }
}

function stopCounter() {
    clearInterval(timer);
    timer = null;
}

function resetCounter() {
    stopCounter();
    count = 0;
    updateDisplay();
}

function increase() {
    count++;
    updateDisplay();
}

function decrease() {
    count--;
    updateDisplay();
}
