import express from "express";

const route = express.Router();

const products = [
  { id: 1, name: "Apple", price: 10000 },
  { id: 2, name: "Banana", price: 15000 },
];

route.get("/", (req, res) => {
  res.json(products);
});

route.post("/", (req, res) => {
  const { name, price } = req.body;
  const newProduct = { id: Date.now(), name, price };
  products.push(newProduct);
  res.status(201).json({ products: newProduct });
});

route.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  products = products.map((fr) => (fr.id == id ? { id, name, price } : fr));
  res.status(200).json({ message: "Fruit updated", data: { id, name, price } });
});

route.delete("/:id", (req, res) => {
  const { id } = req.params;
  products = products.filter((p) => p.id != id);
  res.status(200).json({ message: "Fruit deleted" });
});

export default route;
