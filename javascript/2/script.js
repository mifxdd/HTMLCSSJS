let arr = ['a', 'b', 'c'];

for (let elem of arr) {
    alert(elem)
}

let letters = ['a', 'b', 'c', 'd'];
let string = letters.join(" + ");

alert(string)

let short_array = ['1', '345', '5234', '94']
alert(`Массив: ${short_array}.\nДлина массива: ${short_array.length}\nПоследний элемент: ${short_array[short_array.length-1]}`)

for (let i = 0; i < short_array.length; i++) {
  short_array[i] += 3;
};

alert(short_array);

short_array[short_array.length] = "43";
alert(`Результат добавления элемента по индексу: ${short_array}`);

short_array[short_array.length+2] = "654";
alert(`Создание разреженного массива: ${short_array}`);

short_array.push("432654");
alert(`Добавление через push: ${short_array}`);

delete short_array[short_array.length-1];
alert(`Удаление последнего элемента массива через delete: ${short_array}`);