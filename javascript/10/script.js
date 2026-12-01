'use strict';

function multiply(a, b) {
    return a * b;
}

const divide = function (a, b) {
    return a / b;
};

const subtract = (a, b) => a - b;
const calculate = multiply;

const first = multiply(3, 4);
const second = divide(12, 3);
const third = subtract(10, 6);

document.querySelector('#result').innerHTML = `
    <p>Объявление функции: 3 × 4 = ${first}</p>
    <p>Функциональное выражение: 12 / 3 = ${second}</p>
    <p>Стрелочная функция: 10 − 6 = ${third}</p>
    <p>Функция в переменной calculate: 5 × 2 = ${calculate(5, 2)}</p>
    <p>Тип функции: ${typeof multiply}</p>
`;
