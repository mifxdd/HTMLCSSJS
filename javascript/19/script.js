'use strict';

const date = new Date(2024, 0, 15, 10, 30);
const pad = value => String(value).padStart(2, '0');
const formatted = `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
const weekday = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][date.getDay()];
const timestamp = date.getTime();

 document.querySelector('#result').innerHTML = `
    <p>Дата: ${formatted}</p>
    <p>День недели: ${weekday}</p>
    <p>Timestamp (мс): ${timestamp}</p>
`;
