'use strict';

const city = document.querySelector('#city');
const result = document.querySelector('#result');

function showSelection() {
    result.textContent = `Выбран город: ${city.value}; номер пункта: ${city.selectedIndex}.`;
}

city.addEventListener('change', showSelection);
showSelection();
