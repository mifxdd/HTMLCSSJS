'use strict';

const button = document.querySelector('#button');
const result = document.querySelector('#result');

button.addEventListener('click', event => {
    result.textContent = `Тип события: ${event.type}; элемент: ${event.target.tagName.toLowerCase()}.`;
});
