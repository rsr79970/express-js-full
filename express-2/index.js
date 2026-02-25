import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const users = ["Ali", "Aziz", "Abdulloh"];

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Ism yuborildi!" });
    }

    users.push(name);
    res.status(201).json({
      message: `Yangi foydalanuvchi qoshildi: ${name}`,
      allUsers: users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Xatolik yuz berdi!" });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});