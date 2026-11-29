'use strict';

let a = 10;
let b = 2;

alert(`${a} + ${b} = ${a + b}`);

document.querySelector('#result').innerHTML = `
    <p>Переменная a: ${a}</p>
    <p>Переменная b: ${b}</p>
    <p>Сложение: ${a} + ${b} = ${a + b}</p>
    <p>Вычитание: ${a} - ${b} = ${a - b}</p>
    <p>Умножение: ${a} * ${b} = ${a * b}</p>
    <p>Деление: ${a} / ${b} = ${a / b}</p>
    <p>Строка: ${'Привет, JavaScript!'}</p>
    <p>Логическое значение: ${true}</p>
`;

// Исправленные варианты типичных ошибок из практики.
let num1 = 1;
let num2 = 2;
let digits = '123';
let number = 123;
let counter = 0;
counter++;

document.querySelector('#errors').innerHTML = `
    <p>Сумма чисел, а не склейка строк: ${'сумма: ' + (num1 + num2)}</p>
    <p>Сумма цифр строки 123: ${Number(digits[0]) + Number(digits[1]) + Number(digits[2])}</p>
    <p>Последняя цифра числа 123: ${String(number)[String(number).length - 1]}</p>
    <p>Количество цифр в числе 123: ${String(number).length}</p>
    <p>Значение после увеличения счётчика: ${counter}</p>
`;

// Практика на операции.
let secondsInDay = 24 * 60 * 60;
let secondsInMonth = 30 * secondsInDay;
let secondsInYear = 365 * secondsInDay;
let minutesInDay = 24 * 60;
let minutesInYear = 365 * minutesInDay;
let bytesInMegabyte = 1024 ** 2;
let bytesInGigabyte = 1024 ** 3;
let bytesInTenGigabytes = 10 * bytesInGigabyte;
let bytesInTerabyte = 1024 ** 4;
let kilobytesInTerabyte = bytesInTerabyte / 1024;

document.querySelector('#operations').innerHTML = `
    <p>Секунд в сутках: ${secondsInDay}</p>
    <p>Секунд в 30 сутках: ${secondsInMonth}</p>
    <p>Секунд в году: ${secondsInYear}</p>
    <p>Минут в сутках: ${minutesInDay}</p>
    <p>Минут в году: ${minutesInYear}</p>
    <p>Байт в мегабайте: ${bytesInMegabyte}</p>
    <p>Байт в гигабайте: ${bytesInGigabyte}</p>
    <p>Байт в 10 гигабайтах: ${bytesInTenGigabytes}</p>
    <p>Байт в терабайте: ${bytesInTerabyte}</p>
    <p>Килобайт в терабайте: ${kilobytesInTerabyte}</p>
`;

// Практика на формулы.
let r = 5;
let squareArea = 4 ** 2;
let sideA = 4;
let sideB = 6;
let celsius = 25;
let fahrenheit = 77;

document.querySelector('#formulas').innerHTML = `
    <p>Площадь круга (r = ${r}): ${(Math.PI * r ** 2).toFixed(2)}</p>
    <p>Площадь квадрата (сторона = 4): ${squareArea}</p>
    <p>Площадь прямоугольника (${sideA} × ${sideB}): ${sideA * sideB}</p>
    <p>Периметр прямоугольника (${sideA} × ${sideB}): ${2 * (sideA + sideB)}</p>
    <p>${celsius} °C = ${(celsius * 9 / 5 + 32).toFixed(1)} °F</p>
    <p>${fahrenheit} °F = ${((fahrenheit - 32) * 5 / 9).toFixed(1)} °C</p>
`;
