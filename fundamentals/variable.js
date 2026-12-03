// VARIABLE :   Untuk menyimpan data/informasi
// Syntax : var NAMAVARIABLE
var programName = "JCWD";
console.log(programName);

// rules pembuatan variable
// 1. Nama variable tidak boleh ambigu
// var name = 'Bung Karno";
// ambigu karena bung karno bisa jadi nama orang, nama tempat, nama jalan
var streetName = "Bung Karno"; // benar
// 2. Nama variable bisa ditulis dengan format camelCase, PascalCase, snake_case
// 3. Nama variable tidak boleh diawali dengan angka atau karakter special (kecuali _ dan $)

// ----------------------------------------------------------------------------------------------------------

//                                      var           let         const
// # Nama variable boleh duplikat?        YES           NO          NO
var studentScore = 100;
var studentScore = 80;
console.log(studentScore); //yang dibaca, deklarasi var terakhir hasil 80

const testConst = "A";
const testConst = "B"; // harus dibedakan, let juga sama tapi let bisa diubah isinya

// # Isi variable bisa diubah?            YES           YES         NO

// # Punya aturan scope?                  NO            YES         YES
// let lebih aman dibandingkan var karena aturan nama variable tidak bisa di duplikat dan tidak digabung dengan scope lain
// var sifatnya global..
//  simbol ini {} adalah scope, pembatasan
const footballName = "Timnas";
console.log(footballName);
{
  const footballName = "Malaysia";
  console.log(footballName); //kalau console.log diatas malaysia, error karena variable belum di deklarasikan
}
console.log(footballName); //misalkan const diatas diubah semua menjadi var yang muncul string 'malaysia'
// karena sesuai urutan dia yang terakhir

// -----------------------------------------------------------------------------------------------------------------------------
