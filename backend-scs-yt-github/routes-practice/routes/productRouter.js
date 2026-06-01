import { Router } from "express";
import { fileURLToPath } from "url";
import path from "path";

export const productRouter = Router();
export const newProducts = [];

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

productRouter.get("/add-product", (req, res, next) => {
  res.sendFile(path.resolve(__dirname, "../views/addProduct.html"));
});

productRouter.post("/add-product", (req, res, next) => {
  newProducts.push(req.body);
  // res.sendFile(path.resolve(__dirname, "../views/productAdded.html"));
  res.render("productAdded", { newProducts, pageTitle: "Product Added" });
});
