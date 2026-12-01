'use strict';

const list = document.querySelector('#list');
const paragraphs = list.querySelectorAll('p');
const firstById = document.getElementById('list').firstElementChild;

 document.querySelector('#result').innerHTML = `
    <p>Найдено абзацев внутри section: ${paragraphs.length}</p>
    <p>Первый абзац: ${firstById.textContent}</p>
    <p>Родитель первого абзаца: ${firstById.parentElement.tagName.toLowerCase()}</p>
`;
