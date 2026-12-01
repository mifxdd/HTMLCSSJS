'use strict';

const text = document.querySelector('#text');
text.style.color = 'blue';
text.style.fontWeight = 'bold';

document.querySelector('#result').textContent =
    `Изменены inline-стили: цвет ${text.style.color}, жирность ${text.style.fontWeight}.`;
