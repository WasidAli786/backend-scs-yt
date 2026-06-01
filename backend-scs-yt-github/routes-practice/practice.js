import express from "express";
import userRouter from "./routes/userRouter.js";
import { productRouter } from "./routes/productRouter.js";
import { resolveRoot } from "./utils/pathUtil.js";

const app = express(); // Create a server instance
app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/user", userRouter);
app.use("/product", productRouter);
app.use(express.static((resolveRoot, "public"))); // To get the static path like public folder

app.use((req, res, next) => {
  // res.sendFile(resolveRoot("views", "404.html")); // for plain html file rendering
  res.status(404).render("404", { pageTitle: "404 - Not found!" });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server is running on PORT ${PORT}`);
});
