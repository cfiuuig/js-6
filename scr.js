let array = [23, 324, 434, 56, 34, 6, 34, 53, 45, 43, 63];

let num1 = [];

let num2 = [];

for (let i = 0; i < array.length; i++) {
  if (array[i] % 2 === 0) {
    num1.push(array[i]);
  } else {
    num2.push(array[i]);
  }
}
