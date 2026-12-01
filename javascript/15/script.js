'use strict';

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(number => number * 2);
const even = numbers.filter(number => number % 2 === 0);
const sum = numbers.reduce((total, number) => total + number, 0);
const firstGreaterThanThree = numbers.find(number => number > 3);

document.querySelector('#result').innerHTML = `
    <p>Исходный массив: ${numbers.join(', ')}</p>
    <p>map (умножить на 2): ${doubled.join(', ')}</p>
    <p>filter (чётные): ${even.join(', ')}</p>
    <p>reduce (сумма): ${sum}</p>
    <p>find (первое число больше 3): ${firstGreaterThanThree}</p>
`;
