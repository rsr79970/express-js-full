import express from "express";
import multer from "multer";
import cors from "cors";
const app = express();

app.use(
  cors({
    credentials: true,
  }),
);

app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

function fileFilter(req, file, cb) {
  if (!file.mimetype.startsWith("image/")) {
    return cb(new Error("Only image files are allowed!"), false);
  }
  cb(null, true);
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

app.get("/", (req, res) => {
  res.sendFile("Multer darsinga xush kelibsiz!");
});

app.post("/uploads", upload.single("avatar"), (req, res) => {
  res.json({
    message: "File uploaded successfully",
    filePath: "uploads/" + req.file.filename,
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
