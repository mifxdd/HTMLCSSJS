'use strict';

const input = document.querySelector('#task');
const list = document.querySelector('#list');

document.querySelector('#add').addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;

    const item = document.createElement('li');
    item.textContent = text;
    list.append(item);
    input.value = '';
});
