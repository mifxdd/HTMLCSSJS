'use strict';

const value = 'внешняя переменная';

function showScope(value) {
    const localValue = 'локальная переменная';
    return `Параметр функции: ${value}; ${localValue}`;
}

const firstResult = showScope('параметр функции');
const secondResult = showScope('другой параметр');

document.querySelector('#result').innerHTML = `
    <p>До вызова: ${value}</p>
    <p>${firstResult}</p>
    <p>${secondResult}</p>
    <p>После вызовов внешняя переменная не изменилась: ${value}</p>
`;
