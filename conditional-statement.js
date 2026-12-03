// CONDITIONAL STATEMENTS   :  untuk memberikan keputusan

// If
const age = 18;

if (age >= 17) {
  console.log(`You can create an Identity Card.`);
  console.log(`>>>`);
}

if (age >= 17) console.log(`You can create an ID Card.`);
//  digunakan untuk 1 baris perintah, kalau lebih gunakan format yang diatas

console.log(`>>>`);

// If Else
/*
    Syntac:

    if (condition) {
        block of code
      } else {
        block of code
    }
*/

const totalPrice = 100000;
const paymentCostumer = 50000;

if (paymentCostumer >= totalPrice) {
  console.log(`Payment Succesful`);
} else {
  console.log(`Payment Failed`);
}

console.log(`>>>`);

// nested if
// berlanjut hingga statement else.
/*
    Syntax:

    if (condition) {
        block of code
      } else if {
        block of code
      } ... {
        block of code
      } else {
        block of code
        }
 */

const examScore = 80;

if (examScore >= 90) {
  console.log(`A`);
} else if (examScore > 80) {
  console.log(`B`);
} else if (examScore >= 70) {
  console.log(`C`);
} else {
  console.log(`D`);
}

console.log(`>>>`);

// switch case
// === value, so cant be used for the above conditions
// can use comparators

const grade = `B`;

switch (grade) {
  case `A`:
    console.log(`Excellent`);
    break;
  case `B`:
    console.log(`Good`);
    break;
  case `C`:
    console.log(`Average`);
    break;
  case `D`:
    console.log(`Lowest`);
    break;
}

