'use strict';

const products = [
    { name: 'Книга', price: 500 },
    { name: 'Тетрадь', price: 120 }
];

function createList(items, renderItem) {
    const list = document.createElement('ul');
    for (const item of items) {
        const listItem = document.createElement('li');
        listItem.textContent = renderItem(item);
        list.append(listItem);
    }
    return list;
}

const list = createList(products, product => `${product.name}: ${product.price} ₽`);
document.querySelector('#result').append(list);
