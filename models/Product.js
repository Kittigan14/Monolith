let products = [];
let id = 1;

class Product {
  constructor(name, price) {
    this.id = id++;
    this.name = name;
    this.price = price;
  }
}

module.exports = { products, Product };
