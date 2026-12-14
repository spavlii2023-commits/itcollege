// Лабораторна робота №11. Робота з функціями та функціональними виразами
// Варіант 2

// ---------- Завдання 1. Іменована функція findMax(a, b) ----------
function findMax(a, b) {
  return a > b ? a : b;
}

console.log('Завдання 1. findMax(8, 15) =', findMax(8, 15));

// ---------- Завдання 2. Функціональний вираз subtract(a, b) ----------
const subtract = function (a, b) {
  return a - b;
};

console.log('Завдання 2. subtract(10, 4) =', subtract(10, 4));

// ---------- Завдання 3. Стрілкова функція sqrt(n) ----------
const sqrt = n => Math.sqrt(n);

console.log('Завдання 3. sqrt(81) =', sqrt(81));

// ---------- Завдання 4. Рекурсивна функція geometricProgression(n, a, r) ----------
function geometricProgression(n, a, r) {
  if (n === 1) {
    return a;
  }
  return a * r ** (n - 1) + geometricProgression(n - 1, a, r);
}

console.log('Завдання 4. geometricProgression(5, 2, 3) =', geometricProgression(5, 2, 3));

// ---------- Завдання 5. Замикання createDivider(divisor) ----------
function createDivider(divisor) {
  return function (number) {
    return number / divisor;
  };
}

const half = createDivider(2);
const third = createDivider(3);

console.log('Завдання 5. half(10) =', half(10));
console.log('Завдання 5. third(10) =', third(10));

// ---------- Завдання 6*. Функція processSet(set, callback) ----------
function processSet(set, callback) {
  set.forEach(element => {
    callback(element);
  });
}

const numbersSet = new Set([10, 20, 30, 40]);

console.log('Завдання 6*. Половина кожного елемента множини:');
processSet(numbersSet, element => console.log(element / 2));
