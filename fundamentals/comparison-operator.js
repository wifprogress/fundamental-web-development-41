// COMPARISON OPERATOR
// ==
// ===
// !=
// !==
// >
// >=
// <
// <=

//  == Membandingkan nilainya saja vs === Membandingkan nilai dan tipe data (typeof)
console.log("abc" == "abc"); //true
console.log(123 == "123"); //true
console.log(123 === "123"); //false
console.log("Purwadhika" == "purwadhika"); //false, karena javascript case sensitive, beda di huruf kapital
console.log("Purwadhika" === "purwadhika"); //false

// != vs !== (sama dengan diatas)
console.log("abc" != "abc"); //false
console.log(123 != "123"); // false, karena nilainya sama
console.log(123 !== "123"); //true, karena typeof yang berbeda

console.log(null == undefined); //true karena nilainya sama-sama tidak ada atau nol
console.log(null === undefined); //false karena disini membandingkan typeof, tipe data

// < <= dan > >=
console.log(100 < 100); //false karena 100 nilainya sama
console.log(100 <= 100); //true karena kurang dari sama dengan

//----------------------------------------------------------------------------------------------------------------

// Javascript index mulai dari 0
// '12345' index 0 angka 1, index 6 angka 5

// substring bisa mulai denagn angka lebih besar dari end index
// index mulai dari 0
// .search 1 karakter saja

//endIndex bisa lebis besar dari seluruh string, misal '12345' index dicari sampai 1000, hasil yang ditemukan seluruh string

//perubahan hanya pada string yang pertama ditemukan

//METHOD : Code siap pakai, berfungsi untuk manipulasi data

//STRING METHODS

//Slice ==> startIndex tidak bisa lebih besar dari endIndex
//.slice(startIndex, endIndex)
const description1 = "Lorem ipsum dolor amet";
console.log(description1.slice(0, 5)); //slice index 0 sampai index 4 --> 'Lorem'
console.log(description1.slice(3, 7)); //slice index 3 sampai 6 --> 'em i'
console.log(description1.slice(8, 4)); //output kosong karena startIndex tidak bisa lebih besar dari endIndex

//SUBSTRING ==> startIndex bisa lebih besar dari endIndex, mirip dengan slice
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";
console.log(title.substring(0, 5)); // slice index 0 sampai index 4
console.log(title.substring(8, 4)); //

//REPLACE
//.replace(findText, newText)
const description2 = "Belajar Pemrograman Javascript dan Javascript";
console.log(description2.replace("Javascript", "Typescript")); // case sensitive

//toUpperCase & toLowerCase
// .toUpperCase -> konversi menjadi huruf besar
// .toLowerwCase -> konversi menjadi huruf kecil
const alphabets = "abcDEF";
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

//indexOf & lastIndexOf -> index huruf bukan kata, hasilnya nomor index
// ..indexOf -> Mencari index suatu data
// .lastIndexOf -> Mencari index terakhir suatu data
const characters = "Purwadhika Digital School";
console.log(characters.indexOf("a"));
console.log(characters.lastIndexOf("a"));

// SEARCH -> per huruf bukan kata
// .search (findText) -> Mencari suatu karakter, outputnya berupa boolean, ada tidaknya di string tersebut
const description3 = "Belajar Web Development";
console.log(description3.search("W"));
