// Di sebuah supermarket terdapat banyak produk dengan berbagai kategori, seperti food & beverage, fashion, dan elektronik.
// 01 = sebutkan property apa saja yang terdapat di tiap- tiap kategori produk

// foodBeverage
// name, price, discount, category

// 02 - buatkan class untuk tiap-tiap kategori produk

// INHERITANCE
// karena ada overlap properties di setiap class
console.log(`INHERITANCE`);
class product {
  constructor(name, price, discount, category) {
    this.name = name;
    this.price = price;
    this.discount = discount;
    this.category = category;
  }
}

class foodBeverage extends product {
  constructor(
    name,
    price,
    discount,
    expiryDate,
    weight,
    calories,
    flavour,
    category,
  ) {
    super(name, price, discount, category);
    this.expiryDate = expiryDate;
    this.weight = weight;
    this.calories = calories;
    this.flavour = flavour;
  }
}

class fashion extends product {
  constructor(
    name,
    price,
    discount,
    size,
    color,
    material,
    brand,
    category,
    gender,
  ) {
    super(name, price, discount, category);
    this.size = size;
    this.color = color;
    this.material = material;
    this.brand = brand;
    this.category = category;
    this.gender = gender;
  }
}
