'use strict';

const message = document.querySelector('#message');
message.textContent = 'Текст найден и изменён через DOM.';

const result = document.querySelector('#result');
result.textContent = `Тег найденного элемента: ${message.tagName.toLowerCase()}`;
