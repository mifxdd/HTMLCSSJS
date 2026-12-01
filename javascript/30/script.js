'use strict';

const list = document.querySelector('#list');
let itemNumber = 0;

document.querySelector('#add').addEventListener('click', () => {
    itemNumber++;
    const item = document.createElement('li');
    item.textContent = `Элемент ${itemNumber}`;
    list.append(item);
});

document.querySelector('#remove').addEventListener('click', () => {
    list.lastElementChild?.remove();
});
