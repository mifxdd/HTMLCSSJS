'use strict';

const matrix = [
    [1, 2, 3],
    [4, 5, 6]
];

let total = 0;
let rows = '';
for (const row of matrix) {
    rows += `<p>${row.join(', ')}</p>`;
    for (const value of row) {
        total += value;
    }
}

const student = {
    name: 'Миша',
    marks: {math: 5, english: 4}
};

document.querySelector('#result').innerHTML = `
    <p>Двумерный массив:</p>
    ${rows}
    <p>Сумма всех элементов: ${total}</p>
    <p>Оценка по математике из вложенного объекта: ${student.marks.math}</p>
`;
