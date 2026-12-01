'use strict';

const [first, second, ...others] = ['яблоко', 'груша', 'слива', 'вишня'];
const { name, age, city = 'не указан' } = { name: 'Ира', age: 22 };

function showUser({ name: userName, age: userAge }) {
    return `${userName}, ${userAge} года`;
}

document.querySelector('#result').innerHTML = `
    <p>Из массива: ${first}, ${second}; остальные: ${others.join(', ')}</p>
    <p>Из объекта: ${name}, ${age}; город: ${city}</p>
    <p>Деструктуризация параметра: ${showUser({ name: 'Олег', age: 30 })}</p>
`;
