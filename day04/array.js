// ARRAY

//  Declaration
const alphabets = [`a`, `b`, `c`, `d`, `e`];
const randomStr = new Array(`x`, `y`, `z`);

// Read Data
const fruits = [`apel`, `anggur`, `jeruk`, `nanas`];
console.log(fruits[1]); // index masih sama mulai dari 0
console.log(fruits[100]) / //undefined because it is longer than the actual array
  // try this below with update data array
  console.log(fruits);

console.log(`----------------`);

//  Update Data
const foods = [`ayam`, `daging`, `ikan`];
foods[2] = `kucing`;
foods[5] = `anjing`;
console.log(foods);

console.log(`-------------------`);

// Delete Data

const kota = [`tangerang`, `jakkarta`, `bandung`];
delete kota[0];
console.log(kota);

console.log(`------------------`);
