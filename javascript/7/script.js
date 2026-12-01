'use strict';

const number = 4.7;
const text = 'JavaScript';
const colors = ['красный', 'зелёный', 'синий'];

const rounded = Math.round(number);
const upper = text.toUpperCase();
const part = text.slice(0, 4);
const hasGreen = colors.includes('зелёный');
const colorPosition = colors.indexOf('синий');

// slice возвращает часть массива, не изменяя исходный массив.
const firstColors = colors.slice(0, 2);

document.querySelector('#result').innerHTML = `
    <p>Math.round(${number}): ${rounded}</p>
    <p>toUpperCase(): ${upper}</p>
    <p>slice() строки: ${part}</p>
    <p>includes('зелёный'): ${hasGreen}</p>
    <p>indexOf('синий'): ${colorPosition}</p>
    <p>slice() массива: ${firstColors.join(', ')}</p>
`;
