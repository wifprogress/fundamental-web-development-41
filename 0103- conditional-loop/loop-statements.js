// FOR LOOP
/*
    Syntax:
    for (first condition; condition; exit way) {
    code block
    };

    work order :
    - start with i = 0 as input
     - move to conditon
     - execute the code block
     - exit way
     - loop to condition
     - looping until condition is met
*/

/*
 i++ = incremental loop (adds 1)
 i-- = decremental loop (subtract 1)
 i+= N OR i-= N = add or subtract by N, N is number */

//  this code will print number 0 - 4
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// WHILE LOOP
/*
    Syntax:
    while (condition) {
        code block;
    }

    checks the condition first before executing code block

 */

{
  let i = 0;
  while (i < 3) {
    console.log(`Hello, WHILE LOOP!`);
    i++;
  }
}

// DO WHILE LOOP
/*
    Syntax:
    do {
        code block;
        } while (condition)
*/
// run the task first then checks the condition

let init = 0;
do {
  console.log(`hello, do while loop`);
  init++;
} while (init < 0);

console.log(`a`);


// BREAK    : stop a loop

for (let i = 5; i <= 10; i++) {
    console.log(i); // 5 -> 6 -> 7
    if (i === 7) break;
}

//  CONTINUE    : continue a loop after, skips 1. melewati 1x looping
for (let i = 5; i <= 10; i++) {
    if(i === 7) continue;
    console.log(i)
}