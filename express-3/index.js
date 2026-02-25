import express from "express";

const app = express();
app.use(express.json());

let students = [
  {
    id: 1,
    name: "Farruh",
  },
  {
    id: 2,
    name: "Javohir",
  },
];

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const { name } = req.body;
  const newStudent = { id: Date.now(), name };
  students.push(newStudent);
  res.json({
    message: "Student qoshildi",
    newStudent,
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
