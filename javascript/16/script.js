'use strict';

const first = [1, 2];
const second = [3, 4];
const combined = [...first, ...second];
const copy = [...first];
const person = { name: 'Маша', age: 20 };
const updatedPerson = { ...person, age: 21 };

document.querySelector('#result').innerHTML = `
    <p>Объединение массивов: ${combined.join(', ')}</p>
    <p>Копия первого массива: ${copy.join(', ')}</p>
    <p>Копия объекта с новым возрастом: ${JSON.stringify(updatedPerson)}</p>
`;
