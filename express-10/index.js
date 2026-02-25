import express from "express";

const app = express();

app.use(express.json());

let products = [
  { id: 1, name: "apple" },
  { id: 2, name: "banana" },
];

app.get("/products", (req, res) => {
  res.json({ success: true, products });
});

app.post("/products", (req, res) => {
  try {
    const { name } = req.body;
    products.push({ id: Date.now(), name });
    res.status(201).json({ success: true, message: "Product created" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

app.patch("/products/:id", (req, res) => {
  try {
    const { name } = req.body;
    const { id } = req.params;
    products = products.map((el) => (el.id == id ? { ...el, name } : el));
    res.status(200).json({
      success: true,
      message: "Product updated",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

app.delete("/products/:id", (req, res) => {
  try {
    const { id } = req.params;
    products = products.filter((el) => el.id != id);
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error });
  }
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000")
})