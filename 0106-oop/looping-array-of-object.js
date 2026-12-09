const products = [
  { name: `Indomie`, price: 3100 },
  { name: `Pepsodent`, price: 190000 },
];

products[0]; // {name: `Indomie`, price: 3100}
products[0].name; // Indomie
products[1]["price"]; // 19000

console.log(`for loop----------`);

for (let i = 0; i < products.length; i++) {
  console.log(products[i].name);
  console.log(products[i].price);
}

console.log(`for of loop ------------------------------`);

for (let product of products) {
  //product is the name, products is the index of the array
  console.log(product.name);
  console.log(product.price);
}

console.log(`forEach-----------------`);

products.forEach((produknya) => {
  console.log(produknya.name);
  console.log(produknya.price);
});
