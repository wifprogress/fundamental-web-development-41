// ARRAY METHODS

const numbers = [1, 2, 3, 4, 5];

// .push    : Menambahkan item baru di index terakhir array
numbers.push(1000);
console.log(numbers);

// .unshift : Menambahkan item baru di index paling awal array
numbers.unshift(123);
console.log(numbers);

console.log(`--------------`);

const randomArr = [`banten`, true, 123];

// .shft    : Menghapus item di index paling awal
randomArr.shift();
console.log(randomArr);

// .pop     : menghapus item di index paling akhir
randomArr.pop();
console.log(randomArr);

console.log(`------------------`);

// .splice  : Menambahkan, merubah, menghapus item di array
// .splice(startIndex; totalDataToDelete; newData, newData, ...)
const fruits = [`Nanas`, `Anggur`, `Jeruk`];

fruits.splice(0, 2);
console.log(fruits);

const cars = [`Toyota`, `Daihatsu`, `Honda`];

cars.splice(1, 1, `Wuling`, `Jaecoo`);
console.log(cars);

const vege = [`Kol`, `Brokoli`, `Wortel`];

vege.splice(2, 0, `Sawi`);
console.log(vege);

console.log(`------------------`);

// .concat  : Menggabungkan 2 array
const num1 = [1, 2, 3];
const num2 = [111, 222, 333];
const result = num1.concat(num2, num1);

console.log(result);

console.log(`------------`);

// .slice
const programsInPurwadhika = [`JCWD`, `JCDM`, `JCBDA`, `JCAI`];
console.log(programsInPurwadhika.slice(0, 3)); // slice dari index 0-2

// .includes    : mengecek suatu data di dalam array = hasil boolean
console.log(programsInPurwadhika.includes(`JCDM`));
