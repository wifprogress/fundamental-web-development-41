const fruits = [`Anggur`, `Jeruk`, `Nanas`];
for (let i = 0; i < fruits.length; i++) {
  console.log(i);
  console.log(fruits[i]);
}

// for ... of
const drinks = [`es teh`, `air mineral`, `es teler`];
for (let item of drinks) {
  console.log(item);
}

console.log(`------------`);

// .forEach
console.log(`--------------------`);

const numbers = [100, 50, 10, 5];

numbers.forEach((item, index) => {
  console.log(item);
  console.log(index);
});

// .map
const newNumbers = numbers.map((item, index) => {
  return item * 2;
});

console.log(newNumbers);

console.log(`------------------------`);

// .filter
const alphabets = [`a`, `b`, `c`, `d`, `e`];
const filteredAlphabets = alphabets.filter((item, index) => {
  if (item === `a`) return item;
});

console.log(filteredAlphabets);
