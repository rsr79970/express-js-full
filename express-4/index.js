import express from "express";

const app = express();

app.get("/product/:id", (req, res) => {
  const { id } = req.params;
  const { discount } = req.query;

  if (discount === "true") {
    res.send(`Mahsulot #${id} chegirma!`);
  } else {
    res.send(`Mahsulot #${id} oddiy narxda.`);
  }
});

app.listen(4200, () => {
  console.log("Server is running on http://localhost:4200");
});
