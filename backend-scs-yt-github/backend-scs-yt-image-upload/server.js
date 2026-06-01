import "dotenv/config";

import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";
import uploadFile from "./services/storage.service.js";
import connectDB from "./config/db.js";
import PostModel from "./models/post.model.js";
import routes from "./routes/index.js";

connectDB();

const app = express();
app.use(express.json()); // To parse json data in the body not form data like (image/file)
const upload = multer({ storage: multer.memoryStorage() }); // New middleware to read file data
app.use(cookieParser());

app.use("/api", routes);

app.post(
  "/posts/create-post",
  upload.single("image"),
  async (req, res, next) => {
    const result = await uploadFile(req.file.buffer);

    const post = await PostModel.create({
      image: result.url,
      caption: req.body.caption,
    });

    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  },
);

app.get("/posts", async (req, res) => {
  const posts = await PostModel.find();

  res.status(200).json({
    message: "Posts fetched successfully",
    posts: posts,
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
