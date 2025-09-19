const { products, Product } = require("../models/Product");

exports.getAll = (req, res) => {
  res.json(products);
};

exports.getOne = (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

exports.create = (req, res) => {
  const { name, price } = req.body;
  const newProduct = new Product(name, price);
  products.push(newProduct);
  res.status(201).json(newProduct);
};

exports.update = (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, price } = req.body;
  product.name = name || product.name;
  product.price = price || product.price;
  res.json(product);
};

exports.remove = (req, res) => {
  const index = products.findIndex(p => p.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });

  products.splice(index, 1);
  res.json({ message: "Deleted successfully" });
};
