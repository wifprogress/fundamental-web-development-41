// FUNCTION : wadah menampung code

// Function Declaration
greeting(); // function bisa diatas deklarasi function nya

function greeting() {
  console.log(`Hello, World!`);
}

// let n = 6;
// for (let i = 0; i < n; i++) {
//   greeting();
// }

// Function Expression  : fungsi yang ada didalam variable?
const welcome = function () {
  console.log(`Welcome1`);
};

// Function Arrow
const printOut = () => {
  console.log(`Print!`);
};

greeting();
welcome();
printOut();

// Function with Params/Parameters
// inside () thing

function calling(name, program) {
  console.log(`Hello, ${name}! Program ${program}`);
}

calling(`Hifni`, 123);
// calling( , `JCWD`); // gabisa kosong
calling(`Ihwan`);
calling();

// Funtion Scope (Function with Return)
// mengeluarkan variable dari dalam scop

function printData() {
  const fullName = `Wira`;
  const address = `BSD`;

  return [fullName, address];
}
// return menggunakan array

const newFullName = printData();
console.log(newFullName[0]);
console.log(newFullName[1]);

//  Destructuring Array
const [ab, bc] = printData();
console.log(ab);
console.log(bc);
// this lays out the variableas if typing const ab and const ba
// make 2 variable
