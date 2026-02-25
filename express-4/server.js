import express from "express";

const app = express();

const students = [
  { id: 1, name: "Abdulloh", age: 15 },
  { id: 2, name: "Javohir", age: 12 },
  { id: 3, name: "Ahamd", age: 13 },
  { id: 4, name: "Abdulaziz", age: 13 },
  { id: 5, name: "Saidamir", age: 14 },
];

app.get("/students", (req, res) => {
  const { minAge, maxAge } = req.query;

  let result = students;

  if (minAge != null) {
    result = result.filter((s) => s.age >= minAge);
  }

  if (maxAge != null) {
    result = result.filter((s) => s.age <= maxAge);
  }

  res.json(result);
});

app.get("/students/:id", (req, res) => {
  const { id } = req.params;

  const student = students.find((s) => s.id == id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

app.listen(3000, () => {
  console.log("Server is running http://localhost:3000");
});