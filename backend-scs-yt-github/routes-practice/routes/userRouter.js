import { Router } from "express";
import { fileURLToPath } from "url";
import path from "path";
import { newProducts } from "./productRouter.js";

const userRouter = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

userRouter.get("/", (req, res, next) => {
  // res.sendFile(path.resolve(__dirname, "../views/home.html")); // for plain html file rendering
  res.render('home')
});

export default userRouter;
