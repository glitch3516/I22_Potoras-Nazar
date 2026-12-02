
"use strict";

// Завдання 1. Підключення JavaScript

console.log("JavaScript успішно підключено!");

// Завдання 2. Створення змінних різних типів

const name = "Назар";
let age = 16;
let average = 9.5;
let isStudent = true;
let empty;
let nothing = null;
const bigNumber = 12345678901234567890n;
const id = Symbol("id");

console.log(name, typeof name);
console.log(age, typeof age);
console.log(average, typeof average);
console.log(isStudent, typeof isStudent);
console.log(empty, typeof empty);
console.log(nothing, typeof nothing);
console.log(bigNumber, typeof bigNumber);
console.log(id, typeof id);

// Завдання 3. Перетворення типів даних

function convert(value, result) {
    console.log(value, typeof value, "->",
                result, typeof result);
}

convert("125", Number("125"));
convert("15.75", Number("15.75"));
convert(250, String(250));
convert(true, String(true));
convert("false", Boolean("false"));
convert(0, Boolean(0));
convert(1, Boolean(1));
convert(null, Number(null));
convert("45px", parseInt("45px"));
convert("12.5kg", parseFloat("12.5kg"));

// Завдання 4. Арифметичні операції

let a = "25";
let b = "5";

let x = Number(a);
let y = Number(b);

console.log("Сума:", x + y);
console.log("Різниця:", x - y);
console.log("Добуток:", x * y);

console.log("Без перетворення:", a + b);
// Результат 255, оскільки рядки об'єднуються.

// Завдання 5. Дослідження перетворення типів

console.log(Number("hello")); // NaN
console.log(Number(""));      // 0
console.log(Boolean("0"));    // true
console.log(Boolean(""));     // false
console.log(String(null));    // "null"
console.log("10" + 5);        // "105"
console.log("10" - 5);        // 5
console.log(typeof null);     // "object"
