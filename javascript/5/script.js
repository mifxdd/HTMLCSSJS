'use strict';

const numbers = [2, 4, 6];
let sum = 0;
let values = '';

for (const number of numbers) {
    sum += number;
    values += `${number} `;
}

let countdown = 3;
let countdownValues = '';
while (countdown > 0) {
    countdownValues += `${countdown} `;
    countdown--;
}

const person = {name: 'Ира', age: 22};
let properties = '';
for (const key in person) {
    properties += `${key}: ${person[key]}; `;
}

document.querySelector('#result').innerHTML = `
    <p>Перебор массива: ${values}</p>
    <p>Сумма элементов: ${sum}</p>
    <p>Обратный отсчёт while: ${countdownValues}</p>
    <p>Перебор свойств объекта: ${properties}</p>
`;
