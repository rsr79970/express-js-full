import express from "express";
const router = express.Router();

let products = [
  { id: 1, name: "apple" },
  { id: 2, name: "banana" },
];

router.get("/", (req, res) => {
  res.json({ success: true, products });
});

router.get("/:id", (req, res, next) => {
  const product = products.find((el) => el.id == req.params.id);

  if (!product) {
    next({ status: 404, message: "Product not found" });
  }

  res.status(200).json({ success: true, data: product });
});

router.post("/", (req, res, next) => {
  try {
    const { name } = req.body;
    products.push({ id: Date.now(), name });
    res.status(201).json({ success: true, message: "Product created" });
  } catch (error) {
    next({ ...error });
  }
});

router.patch("/:id", (req, res, next) => {
  try {
    const { name } = req.body;
    const { id } = req.params;
    products = products.map((el) => (el.id == id ? { ...el, name } : el));
    res.status(200).json({
      success: true,
      message: "product updated",
    });
  } catch (error) {
    next({ ...error });
  }
});

router.delete("/:id", (req, res, next) => {
  try {
    const { id } = req.params;

    products = products.filter((el) => el.id != id);

    res.status(200).json({
      success: true,
      message: "product deleted",
    });
  } catch (error) {
    next({ ...error });
  }
});

export default router;
