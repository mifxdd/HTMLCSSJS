'use strict';

const age = 19;
const temperature = 18;
const hasTicket = true;

let ageMessage;
if (age >= 18) {
    ageMessage = 'Совершеннолетний';
} else {
    ageMessage = 'Несовершеннолетний';
}

const entryMessage = age >= 18 && hasTicket ? 'Вход разрешён' : 'Вход запрещён';
let weather;
switch (true) {
    case temperature < 0:
        weather = 'мороз';
        break;
    case temperature < 20:
        weather = 'прохладно';
        break;
    default:
        weather = 'тепло';
}

document.querySelector('#result').innerHTML = `
    <p>Возраст ${age}: ${ageMessage}</p>
    <p>Проверка возраста и билета: ${entryMessage}</p>
    <p>При температуре ${temperature} °C: ${weather}</p>
`;
