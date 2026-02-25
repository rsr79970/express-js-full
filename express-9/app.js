import express from "express";

const app = express();

app.get("/joke", async (req, res) => {
  const response = await fetch(
    "https://official-joke-api.appspot.com/random_joke"
  );
  const data = await response.json();

  res.status(200).json(data);
});

app.get("/usd", async (req, res) => {
  const response = await fetch("https://open.er-api.com/v6/latest/USD");
  const data = await response.json();

  res.json({ uzs: data.rates.UZS });
});

app.get("/cat", async (req, res) => {
  const response = await fetch("https://catfact.ninja/fact");
  const data = await response.json();

  res.json(data);
});

app.get("/btc", async (req, res) => {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd"
  );
  const data = await response.json();

  res.json(data);
});

app.get("/age/:name", async (req, res) => {
  try {
    const { name } = req.params;

    const response = await fetch(`https://api.agify.io/?name=${name}`);

    if (!response.ok) {
      return res.status(500).json({ error: "Agify API error" });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch age" });
  }
});

app.get("/country/:name", async (req, res) => {
  const name = req.params.name;

  const response = await fetch(`https://restcountries.com/v3.1/name/${name}`);
  const data = await response.json();
  const country = data[0];

  res.json({
    bayroq: country.flags.png,
    poytaxt: country.capital[0],
    aholi: country.population,
  });
});

app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});
