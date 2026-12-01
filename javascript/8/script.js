'use strict';

function sum(a, b) {
    return a + b;
}

function greet(name = 'гость') {
    return `Привет, ${name}!`;
}

const side = 5;
function getSquareArea(length) {
    return length * length;
}

document.querySelector('#result').innerHTML = `
    <p>Функция с двумя параметрами: 3 + 4 = ${sum(3, 4)}</p>
    <p>Параметр по умолчанию: ${greet()}</p>
    <p>Вызов с аргументом: ${greet('Оля')}</p>
    <p>Результат return: площадь квадрата со стороной ${side} равна ${getSquareArea(side)}</p>
`;
