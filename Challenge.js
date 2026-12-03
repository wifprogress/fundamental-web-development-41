/*
 hitung total belanja
 ketentuan
 1. total belanja >= 200.000 dan member -> diskon 5%
 2. total belanja >= 200.000 dan bukan member -> diskon 3%
 3. total belanja < 200.000 (member/ non member) -> tidak diskon (0%) */

//  INPUT
const totalPrice = 200000;
const isMember = true;

// VARIABLE
const minPurchase = 200000;
const discMember = 0.1;
const discNonMember = 0.03;
let finalPrice = 0;
let deduction = 0;
let discount = 0;

if (totalPrice >= minPurchase && isMember === true) {
  discount = discMember * 100;
  deduction = totalPrice * discMember;
  finalPrice = totalPrice - deduction;
} else if (totalPrice >= minPurchase && isMember === false) {
  discount = discNonMember * 100;
  deduction = totalPrice * discNonMember;
  finalPrice = totalPrice - deduction;
} else {
  discount = 0 * 100;
  deduction = totalPrice * 0;
  finalPrice = totalPrice - deduction;
}

//  RESULTS
console.log(
  `
    Total Price : Rp${totalPrice.toLocaleString(`id-ID`)}
    Discount    : ${discount}%
    Deduction   : Rp${deduction.toLocaleString(`id-ID`)}
    Final Price : RP${finalPrice.toLocaleString(`id-ID`)}
    
    `,
);
