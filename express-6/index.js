import express from "express";
import productsRouter from "./router/products.js";

const app = express();
app.use("/products", productsRouter);

app.listen(4000, () => {
  console.log("Server running on port http://localhost:4000");
});
