'use strict';

const user = {
    name: 'Лена',
    greet(greeting, punctuation = '!') {
        return `${greeting}, ${this.name}${punctuation}`;
    }
};

const detached = user.greet;
const bound = user.greet.bind(user, 'Привет');
const results = [
    user.greet('Здравствуйте'),
    detached.call({ name: 'Игорь' }, 'Добрый день'),
    bound()
];

document.querySelector('#result').innerHTML = results.map(text => `<p>${text}</p>`).join('');
