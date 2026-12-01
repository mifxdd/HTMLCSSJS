'use strict';

const counterModule = (function () {
    let value = 0;

    return {
        increment() {
            value++;
            return value;
        },
        getValue() {
            return value;
        }
    };
})();

const value = document.querySelector('#value');
const update = () => {
    value.textContent = `Значение: ${counterModule.getValue()}`;
};

document.querySelector('#increment').addEventListener('click', () => {
    counterModule.increment();
    update();
});

update();
