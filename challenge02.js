// const randomStr = `Belajar WebDev`;
// let what = randomStr.length;

// let i = 0;

// while (i < what) {
//   console.log(randomStr[i]);
//   i++;
// }

//  indexOf tapi gapake indexOf
// Pake looping

// const randomStr = `Belajar`;
// const findChar = `a`;

// for (let i = 0; i < randomStr.length; i++) {
//   if (randomStr[i] === findChar) {
//     console.log(i);
//     break;
//   }
// }

// check odd or even number

const number = 5;

let numDivisor = number % 2;

if (numDivisor === 0) {
  console.log(`even`);
} else {
  console.log(`odd`);
}

console.log(`-----`);

// check prime number
/*
determine if number is prime 
only divisible by 1 and its own
*/
const primeCheck = 15;
let isPrime = true;

if (primeCheck <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i < primeCheck; i++) {
    if (primeCheck % i === 0) {
      isPrime = false;
      break;
    }
  }
}

if (isPrime === true) {
  console.log(`prime`);
} else {
  console.log(`not prime`);
}

console.log(`-----`);

// find the sum of numbers 1 to N

{
  let number = 123;
  let sum = 0;

  for (let i = 0; i <= number; i++) {
    sum = i + sum;
  }

  console.log(sum);
}

console.log(`-----`);

// factorial of N number
{
  let numberFactor = 10;
  let factorial = 1;

  for (let i = 1; i <= numberFactor; i++) {
    factorial = i * factorial;
  }
  console.log(factorial);
}

console.log(`-----`);

// fibonacci of the first N number
//  example 15 = 610
/*
0   1  
1   2
1   3 1+0
2   4 1+1
3   5 3+2
5   6 5+3
8   7
13  8
21  9
34  10
55  11
89  12
144 13
233 14
377 15
610 16

*/

{
  let count = 15;
  let a = 0;
  let b = 1;

  for (let i = 2; i <= count; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  console.log(b);
}
