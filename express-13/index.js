import express from "express";
import courses from "./data/courses.js";

const app = express();
app.use(express.json());

app.get("/api/courses", (req, res) => {
  const { search, level } = ery;

  let result = courses;

  if (search) {
    const q = search.toLowerCase();
    result = result.filter((course) => course.title.toLowerCase().includes(q));
  }

  if (level) {
    let l = level.toLowerCase();
    result = result.filter((course) => course.level.toLowerCase() === l);
  }

  res.status(200).json({
    success: true,
    data: result,
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
