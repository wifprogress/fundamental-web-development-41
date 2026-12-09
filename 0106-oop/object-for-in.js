// OBJECT

console.log(`CREATE OBJECT---------`);

// create with object literal syntax
const user = {
  username: "Defryan",
  email: "defryan@gmail.com",
  password: "abc12345",
};
// untuk 1 user saja
// untuk menambah user, buat object baru
const user1 = {
  // ...
  // ...
  // ...
};

user.address = "Add properties test"; // add properties

// create with object constructor syntax
const profile = new Object();
profile.fullname = "M Defryan"; // add properties, similar ways
profile.address = "Bogor";
profile.hobby = "Ngoding";

console.log(user);
console.log(profile);

const student = {
  greeting() {
    // not necessary to declare function when making it inside an object
    console.log(`Hello, student`);
  },
};

student.greeting();

const userProfile = {
  firstName: "Mahmud",
  lastName: "Akbar",
  password: "abc12345",
  "full-adress": "...",
};

console.log(userProfile.firstName);
console.log(userProfile.lastName);
console.log(userProfile["password"]);
console.log(userProfile["full-adress"]);

// MUTABLE VS IMMUTABLE
console.log(`MUTABLE vs IMMUTABLE------------`);

// IMMUTABLE : Primitive data type (string, number, etc)
let fullName = "Mahmud Akbar";
fullName[0] = "S"; // tidak merubak fullname
fullName = "John Akbar"; // harus re assign variable untuk mengubah
console.log(fullName);

// MUTABLE : object, array
const fruits = [`Anggur`];
fruits.push(`Nanas`);
console.log(fruits);

//Reference
console.log(`Reference`);

const vegetables = [`Brokoli`, `Sawi`]; // reference
const newVegetables = vegetables;
newVegetables.push(`Kangkung`);
console.log(newVegetables);
console.log(vegetables); // keduanya berubah karena memiliki reference yang sama
// use spread operator

// Spread Operator : untuk menghindari reference data/type
console.log(`Spread Operator-----------`);
{
  const vegetables = [`Brokoli`, `Sawi`];
  const newVegetables = [...vegetables]; // ... disebut dengan Spread Operator
  newVegetables.push(`Wortel`);
  console.log(vegetables);
  console.log(newVegetables);

  const user = {
    username: `Cena`,
  };
  const newUser = { ...user };
  newUser.password = `abc12345`;
  console.log(user);
  console.log(newUser);
}

// Destructuring Assignment
console.log(`destructuring assignment------------------`);
{
  const foods = [`Ayam`, `Bebek`, `Sapi`];
  const [food1, food2, food3] = foods; // destructuring an array is in accordance to the index
  console.log(food1);
  console.log(food2);
  console.log(food3);

  const studentPwd = {
    fullName: "John Cena",
    address: "Bintaro",
    age: 25,
  };

  const { age, address, fullName } = studentPwd; //the order doesnt matter. the name has to be the same as the "KEY"
  console.log(fullName);
  console.log(address);
  console.log(age);
}

// FOR IN Loop
console.log(`For ... in Loop---------------------`);
{
  const user = {
    username: "Jane Doe",
    email: "jade@doemail.com",
  };

  for (let ayy in user) {
    // loop for untuk object (in), mencari key di dalam object
    console.log(ayy);
    console.log(user[ayy]); // user[username] ---> user[email]
  }
}
