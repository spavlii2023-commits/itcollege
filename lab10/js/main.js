// Лабораторна робота №10. Робота з циклами в JavaScript
// Варіант 2

// ---------- Завдання 1. Матриця n*n з 0 та 1 ----------
function buildMatrix(n) {
  console.log(`Завдання 1. Матриця ${n}x${n} з 0 та 1:`);
  for (let i = 0; i < n; i++) {
    const row = [];
    for (let j = 0; j < n; j++) {
      row.push((i + j) % 2 === 0 ? 1 : 0);
    }
    console.log(row.join(' '));
  }
}

// ---------- Завдання 2. Сума ряду a + a*r + ... + a*r^(n-1) ----------
function geometricSeries(a, r, n) {
  let sum = 0;
  const terms = [];
  for (let i = 0; i < n; i++) {
    const term = a * r ** i;
    terms.push(term);
    sum += term;
  }
  console.log(`Завдання 2. Ряд: ${terms.join(' + ')}`);
  console.log(`Завдання 2. Сума ряду: ${sum}`);
}

// ---------- Завдання 3. Калькулятор зі switch у циклі while(true) ----------
function calculator() {
  console.log('Завдання 3. Калькулятор. Для виходу введіть "end".');

  while (true) {
    const operation = prompt('Введіть операцію (+, -, *, /, %) або "end" для виходу:');

    if (operation === null || operation.trim().toLowerCase() === 'end') {
      console.log('Роботу калькулятора завершено.');
      return;
    }

    const op = operation.trim();
    if (!['+', '-', '*', '/', '%'].includes(op)) {
      console.log(`Невідома операція: "${op}".`);
      alert(`Невідома операція: "${op}".`);
      continue;
    }

    const firstInput = prompt('Введіть перше число:');
    const secondInput = prompt('Введіть друге число:');

    if (firstInput === null || secondInput === null ||
        firstInput.trim() === '' || secondInput.trim() === '') {
      console.log('Помилка: числа не введено.');
      alert('Помилка: числа не введено.');
      continue;
    }

    const a = Number(firstInput);
    const b = Number(secondInput);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      console.log('Помилка: введено не число.');
      alert('Помилка: введено не число.');
      continue;
    }

    let result;
    switch (op) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        result = b === 0 ? 'ділення на нуль неможливе' : a / b;
        break;
      case '%':
        result = b === 0 ? 'ділення на нуль неможливе' : a % b;
        break;
    }

    console.log(`${a} ${op} ${b} = ${result}`);
  }
}

// ---------- Запуск ----------
const matrixSize = Number(prompt('Введіть розмір матриці n:'));
if (Number.isInteger(matrixSize) && matrixSize > 0) {
  buildMatrix(matrixSize);
} else {
  console.log('Завдання 1. Некоректне значення n, матрицю не побудовано.');
}

const a = Number(prompt('Введіть перший елемент ряду a:'));
const r = Number(prompt('Введіть співвідношення r:'));
const n = Number(prompt('Введіть кількість членів ряду n:'));

if (Number.isNaN(a) || Number.isNaN(r) || !Number.isInteger(n) || n <= 0) {
  console.log('Завдання 2. Некоректні дані, суму ряду не обчислено.');
} else {
  geometricSeries(a, r, n);
}

calculator();
