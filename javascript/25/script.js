'use strict';

const form = document.querySelector('#form');
const result = document.querySelector('#result');

form.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name')).trim();
    const subscribed = formData.has('subscribe');
    result.textContent = `Имя: ${name || 'не введено'}; подписка: ${subscribed ? 'да' : 'нет'}.`;
});
