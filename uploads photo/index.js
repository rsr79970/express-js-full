import express from "express";
import multer from "multer";
import cors from "cors";

const app = express();
app.use(cors());

app.use("/uploads", express.static("uploads"));
app.use("/homeworks", express.static("homeworks"));

const homeworkStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "homeworks/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const homeworkUpload = multer({
  storage: homeworkStorage,
  limits: { fileSize: 2 * 1024 * 1024 },
});

const avatarStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

function avatarFileFilter(req, file, cb) {
  if (
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/png"
  ) {
    cb(null, true);
  } else {
    cb(new Error("Faqat rasm yuklash mumkin! ❌"));
  }
}

const avatarUpload = multer({
  storage: avatarStorage,
  fileFilter: avatarFileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

app.post("/homework", homeworkUpload.single("homework"), (req, res) => {
  const sizeKB = Math.round(req.file.size / 1024);

  res.json({
    message: "Uyga vazifa yuklandi! ✅",
    originalName: req.file.originalname,
    sizeKB: sizeKB,
  });
});

app.post("/avatar", avatarUpload.single("avatar"), (req, res) => {
  res.json({
    message: "Avatar muvaffaqiyatli yuklandi! 😎",
  });
});

app.use((err, req, res, next) => {
  res.status(400).json({
    message: err.message,
  });
});

app.listen(3000, () => {
  console.log("Server running: http://localhost:3000");
});
