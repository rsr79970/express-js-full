import express from "express";

const app = express();
app.use(express.json());

const techProducts = [
  { id: 1, name: "Смартфон Android Pro", price: 49990 },
  { id: 2, name: "Смартфон Galaxy Nova", price: 45990 },
  { id: 3, name: "Смартфон iPhone Max", price: 89990 },
  { id: 4, name: "Смартфон Redmi Note", price: 29990 },
  { id: 5, name: "Смартфон Pixel X", price: 67990 },
  { id: 6, name: "Планшет Tab Pro", price: 39990 },
  { id: 7, name: "Планшет Galaxy Tab", price: 42990 },
  { id: 8, name: "Планшет iPad Style", price: 79990 },
  { id: 9, name: "Умные часы Smart Watch S1", price: 9990 },
  { id: 10, name: "Умные часы Smart Watch S2", price: 13990 },

  { id: 11, name: "Беспроводные наушники AirPods Style", price: 17990 },
  { id: 12, name: "Беспроводные наушники Buds Pro", price: 15990 },
  { id: 13, name: "Проводные наушники Stereo", price: 2490 },
  { id: 14, name: "Игровая гарнитура RGB", price: 7990 },
  { id: 15, name: "Колонка Bluetooth", price: 4990 },
  { id: 16, name: "Умная колонка Home", price: 6990 },
  { id: 17, name: "Аудио база с сабвуфером", price: 12990 },
  { id: 18, name: "Портативный усилитель", price: 5490 },
  { id: 19, name: "Зарядное устройство 65W", price: 2990 },
  { id: 20, name: "Беспроводное зарядное", price: 3490 },

  { id: 21, name: "Ноутбук UltraBook 15", price: 129990 },
  { id: 22, name: "Игровой ноутбук Gaming X", price: 179990 },
  { id: 23, name: "Офисный ноутбук Office Pro", price: 99990 },
  { id: 24, name: "Моноблок All-in-One", price: 159990 },
  { id: 25, name: "Системный блок Gaming PC", price: 189990 },
  { id: 26, name: "Видеокарта RTX 4060", price: 119990 },
  { id: 27, name: "Процессор Core i7", price: 74990 },
  { id: 28, name: "Процессор Ryzen 7", price: 69990 },
  { id: 29, name: "Оперативная память 16GB", price: 8990 },
  { id: 30, name: "Оперативная память 32GB", price: 15990 },

  { id: 31, name: "SSD 512GB", price: 4990 },
  { id: 32, name: "SSD 1TB", price: 8990 },
  { id: 33, name: "Жесткий диск 2TB", price: 6490 },
  { id: 34, name: "Клавиатура механическая", price: 6990 },
  { id: 35, name: "Мышь игровая RGB", price: 3990 },
  { id: 36, name: 'Монитор 24"', price: 10990 },
  { id: 37, name: 'Монитор 27" 4K', price: 24990 },
  { id: 38, name: "Веб-камера Full HD", price: 3490 },
  { id: 39, name: "Микрофон студийный", price: 7990 },
  { id: 40, name: "Коврик для мыши XXL", price: 1290 },

  { id: 41, name: "Геймпад беспроводной", price: 4990 },
  { id: 42, name: "VR-очки", price: 24990 },
  { id: 43, name: "Дрон с камерой", price: 39990 },
  { id: 44, name: "Экшн-камера 4K", price: 17990 },
  { id: 45, name: "Штатив", price: 2190 },
  { id: 46, name: "Power Bank 20000mAh", price: 3990 },
  { id: 47, name: "Power Bank 30000mAh", price: 4990 },
  { id: 48, name: "Фитнес-браслет", price: 2990 },
  { id: 49, name: "Умные очки AR", price: 49990 },
  { id: 50, name: "GPS-трекер", price: 2290 },
];

app.get("/products", (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;

  const start = (page - 1) * limit;
  const end = page * limit;

  const paginatedProducts = techProducts.slice(start, end);

  res.json({
    page: Number(page),
    limit: Number(limit),
    total: techProducts.length,
    products: paginatedProducts,
  });
});

app.get("/filtered", (req, res) => {
  let { minPrice, maxPrice } = req.query;

  minPrice = Number(minPrice) || 0;
  maxPrice = Number(maxPrice) || Infinity;

  const filteredProducts = techProducts.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice
  );

  res.json({
    minPrice: minPrice,
    maxPrice: maxPrice,
    total: filteredProducts.length,
    products: filteredProducts,
  });
});

app.get("/search", (req, res) => {
  let { q, minPrice, page, limit } = req.query;
  q = q?.toLowerCase() || "";

  minPrice = Number(minPrice) || 0;
  page = Number(page) || 1;
  limit = Number(limit) || 3;

  let filteredProducts = techProducts.filter(
    (p) => p.name.toLowerCase().includes(q) && p.price >= minPrice
  );

  const start = (page - 1) * limit;
  const result = filteredProducts.slice(start, start + limit);

  res.json({
    q,
    page,
    limit: limit,
    total: filteredProducts.length,
    products: result,
  });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
