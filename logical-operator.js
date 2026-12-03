// LOGICAL OPARATOR
/*
   AND (&&)
   - Apabila ada 1 kondisi bernilai false, hasil akhir akan false 
   - apabila ingin output terankhir bernilai true, semua kondisi harus bernilai true

   OR (||)
   - Apabila ada 1 kondisi bernilai false, hasil akhir akan true
   - Apabila ingin output akhir bernilai false, semua kondisi harus bernilai false

   NOT (!)
   - negasi/kebalikan
*/

// parseInt : mengubah string jadi number, dilihat dari depan
console.log(parseInt(`123abc1`)); // 123
console.log(parseInt(`bc1`)); //NaN

const randomstr = `z123abc1`;
console.log(parseInt(randomstr));
console.log(Number(randomstr));

console.log(NaN === NaN); // hasil NaN

console.log(`>>>`);

//  AND (&&)

console.log(10 === 10 && 1 === `1`); // true AND false -> false
console.log(String(123) == `123` && 10 === `10` && Number(`1`) === `1`); // true AND false AND false -> false
console.log(1 === 1 && 2 === 2 && `abc` === `abc`); // true AND true AND true -> true

console.log(`>>>`);

// OR
console.log(`abc` == `ABC` || 1 === 1); // false OR treu -> true
console.log(parseInt(`123abc`) === Number(`123abc`) || 100 == `100`); // false OR -> true

console.log(`abc` === `ABC` || (1 === 1 && 10 === `10`)); // false OR true -> true AND false -> false
// dikerjakan dari kiri ke kanan

console.log(`>>>`);

// NOT
console.log(!(1 === 1 && `2` == 2)); // !(true) -> false
