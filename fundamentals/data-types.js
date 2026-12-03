// PRIMITIVE DATA TYPES
//  - String
//  - Number
//  - Boolean
//  - Undefined & Null

// STRING   : tipe data yang nilainya diapit dengan `...` / '...' / "..."
let campusName = "Purwadhika BSD";
console.log(typeof campusName);
let randomString = "12345";
console.log(typeof randomString); //ini string karena diapit dengan '...'

// NUMBER   : tipe data angka
let score = 100;
let discount = 10.5; //untuk desimal pakai .
console.log(typeof score);
console.log(typeof discount);

// BOOLEAN  : tupe data yang berisikan 2 nilai, yaitu true/false
const isGraduated = true;
const isPassed = false;

// UNDEFINED & NULL
let startNumber; //hasil undefined karena belum diberi nilai
let endNumber = null; //hasil null hanya akan muncul bila diberi nilai null
// startNumber = 1000; test saja
console.log(startNumber);

// -------------------------------------------------------------------------------------------------------

// STRING LITERALS
// Ada 2 cara, yang pertama pakai addition, kedua pakai string literals(?) menggunakan backtick (`) di bawah tombol esc
let fullName = "John";
let address = "BSD";
let age = 30;
// Hallo, nama saya adalah fullName. Rumah saya di address, dan umur saya age tahun.
console.log(
  "Hallo, nama saya " +
    fullName +
    ". Rumah saya di " +
    address +
    ", dan umur saya " +
    age +
    " tahun.",
);
console.log(
  `Hallo, nama saya ${fullName}. Rumah saya di ${address}, dan umur saya ${age} tahun.`,
); //pakai backtick `
