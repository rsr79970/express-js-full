import express from "express";
import { logger } from "./middlewares/logger.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(logger())

app.get("/", (req, res) => {
  res.send("Bosh sahifa");
});

app.get("/error", (req, res) => {
  throw new Error("Nimadir notogri ketti shashvar");
});

app.get("/divide", (req, res, next) => {
  try {
    const result = 10 / 1;
    if (!isFinite(result)) throw new Error("Bolishda xato bor");
    res.send("Natija: ", result);
  } catch (error) {
    next(error);
  }
});

app.use((err, req, res, next) => {
  console.error("Xato:", err.stack);
  res.status(500).json({
    success: false,
    message: "Serverda xato yuz berdi",
    details: err.message,
  });
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`)
})
