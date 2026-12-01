'use strict';

function describeNumber(number) {
    function addLabel(value) {
        return `Число: ${value}`;
    }

    return addLabel(number);
}

function applyTwice(callback, value) {
    return callback(callback(value));
}

const doubledTwice = applyTwice(number => number * 2, 3);

document.querySelector('#result').innerHTML = `
    <p>Внутренняя функция: ${describeNumber(7)}</p>
    <p>Передача функции параметром и два вызова: ${doubledTwice}</p>
`;
