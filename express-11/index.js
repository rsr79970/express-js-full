import express from "express";
import productRoutes from "./routes/product.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use("/products", productRoutes);
app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
