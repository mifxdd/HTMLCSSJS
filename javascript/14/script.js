'use strict';

function factorial(number) {
    if (number <= 1) {
        return 1;
    }
    return number * factorial(number - 1);
}

function sumArray(numbers, index = 0) {
    if (index === numbers.length) {
        return 0;
    }
    return numbers[index] + sumArray(numbers, index + 1);
}

const numbers = [2, 4, 6];
document.querySelector('#result').innerHTML = `
    <p>Факториал 5: ${factorial(5)}</p>
    <p>Сумма [${numbers.join(', ')}]: ${sumArray(numbers)}</p>
`;
