'use strict';

function sum(...numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

const [first, ...rest] = ['a', 'b', 'c'];

document.querySelector('#result').innerHTML = `
    <p>Сумма аргументов sum(2, 3, 4): ${sum(2, 3, 4)}</p>
    <p>Первый элемент: ${first}; остальные: ${rest.join(', ')}</p>
`;
