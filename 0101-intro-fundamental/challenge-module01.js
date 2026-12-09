// input variable
// cari 3 digit terakhir

// 1. Input
let phoneNumber = 6281298670123456;
console.log(phoneNumber);

// 2. konversi number ke string
let phoneNumberString = phoneNumber.toString();
console.log(phoneNumberString);

// 3. ambil digit yang ingin ditampilkan -3 dari input
let phoneNumberShow = phoneNumberString.slice(0, phoneNumberString.length - 3);
console.log(phoneNumberShow);

// 4. output hasil
console.log(`${phoneNumberShow}***`);








let number = 1234567890;
console.log(number);

let numberToString = number.toString();
console.log(numberToString);

let numberToShow = numberToString.slice(0, numberToString.length-3);
console.log(numberToShow);

console.log(`${numberToShow}***`);
