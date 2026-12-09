let string: string = "asd";
string = "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";

console.log(string);

const car: {
  brand: string;
  price: number;
}[] = [
  {
    brand: "toyota",
    price: 100000000,
  },
];

console.log(car);

console.log(`excercise-------------------`);

/*
input the alphabet(excel) AA => hasil 27
alphabet = 26, selanjutnya 26 + alphabet
split input jadi array
if input > 1, find alphabet + 26
else find alphabet


 */
{
  const alphabets: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  //   let result: number = 27; //AA
  let input: string = "BA";

  let query = input.split("");

  console.log(query[0]);

  console.log(alphabets.indexOf(query[0]));

  function picker(query: string[]) {
    if (query.length > 1) {
      console.log(
        (alphabets.indexOf(query[0]) + 1) * 26 +
          (alphabets.indexOf(query[1]) + 1),
      );
    } else {
      console.log(alphabets.indexOf(query[0]) + 1);
    }
  }

  console.log(picker(query));

  //   function pickerWithLoop(query) {
  //     let result: number = 0;
  //     for (let i = 0; i < input.length; i++) {
  //       let index: number = alphabets.indexOf(input[i]) + 1;

  //       result = index * 26 + index;
  //     }
  //     return result;
  //   }

  //   pickerWithLoop(query);
}

console.log(`2---------------------`);
// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
// ● Example 1:
// ○ Input: nums = [2,2,1]
// ○ Output: 1
// ● Example 2:
// ○ Input: nums = [4,1,2,1,2]
// ○ Output: 4
// ● Example 3:
// ○ Input: nums = [1]
// ○ Output: 1

/*
 check the array for repeating integer
*/

// const nums: number[] = [2, 2, 1];

// function findUnique(nums: number[]) {
//     nums.forEach((value, index) => (
//         let unique = 0

//         if
//     ))
// }
