'use strict';

const result = (function () {
    const message = 'Функция выполнилась сразу';
    return message;
})();

document.querySelector('#result').textContent = result;
