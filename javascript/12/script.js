'use strict';

function createCounter() {
    let count = 0;

    return function () {
        count++;
        return count;
    };
}

const firstCounter = createCounter();
const secondCounter = createCounter();
const firstValues = [firstCounter(), firstCounter(), firstCounter()];
const secondValue = secondCounter();

document.querySelector('#result').innerHTML = `
    <p>Первый счётчик хранит своё значение: ${firstValues.join(', ')}</p>
    <p>Второй независимый счётчик: ${secondValue}</p>
`;
