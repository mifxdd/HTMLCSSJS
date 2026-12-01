'use strict';

const item = document.querySelector('#item');
const oldState = item.getAttribute('data-state');
item.setAttribute('data-state', 'ready');
item.dataset.type = 'example';

 document.querySelector('#result').innerHTML = `
    <p>Прочитанный data-state: ${oldState}</p>
    <p>Новый data-state: ${item.getAttribute('data-state')}</p>
    <p>Пользовательский data-type: ${item.dataset.type}</p>
`;
