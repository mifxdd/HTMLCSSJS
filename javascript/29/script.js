'use strict';

const result = document.querySelector('#result');
let count = 0;
let timerId = null;

function update() {
    result.textContent = `Счётчик: ${count}`;
}

document.querySelector('#start').addEventListener('click', () => {
    if (timerId !== null) return;
    timerId = setInterval(() => {
        count++;
        update();
    }, 1000);
});

document.querySelector('#stop').addEventListener('click', () => {
    clearInterval(timerId);
    timerId = null;
});
