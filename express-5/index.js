import express from "express";

const app = express();

app.use(express.json());

export let data = [
  { id: 1, name: "banana", price: 80000 },
  { id: 2, name: "apple", price: 10000 },
];

app.get("/fruits", (req, res) => {
  res.json(data);
});

app.post("/fruits", (req, res) => {
  const { name, price } = req.body;
  const newFruit = { name, price, id: Date.now() };
  data.push(newFruit);
  res.status(201).json({ message: "Student posted", data: newFruit });
});

app.put("/fruits/:id", (req, res) => {
  const { id } = req.params;
  const { name, price } = req.body;
  data = data.map((fr) => (fr.id == id ? { id, name, price } : fr));
  res.status(200).json({ message: "Fruit updated", data: { id, name, price } });
});

app.delete("/fruits/:id", (req, res) => {
  const { id } = req.params;
  data = data.filter((p) => p.id != id);
  res.status(200).json({ message: "Fruit deleted" });
});
app.listen(4000, () => {
  console.log("http://localhost:4000");
});
