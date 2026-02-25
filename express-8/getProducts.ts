import express, { type Request, type Response } from "express";

const app = express();

function getProducts(): Promise<string[]> {
  return new Promise<string[]>((resolve) => {
    setTimeout(() => {
      resolve(["Olma", "Banan", "Anor"]);
    }, 1500);
  });
}

app.get("/products", async (req: Request, res: Response) => {
  try {
    const data = await getProducts();
    res.json({ products: data });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
