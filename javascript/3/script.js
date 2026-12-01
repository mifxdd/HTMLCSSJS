'use strict';

const person = {
    name: 'Анна',
    age: 20
};

person.city = 'Москва';
person.age++;

const hasCity = 'city' in person;
const keys = Object.keys(person);

document.querySelector('#result').innerHTML = `
    <p>Объект: ${JSON.stringify(person)}</p>
    <p>Имя: ${person.name}</p>
    <p>Возраст после увеличения: ${person.age}</p>
    <p>Есть свойство city: ${hasCity}</p>
    <p>Ключи объекта: ${keys.join(', ')}</p>
`;
