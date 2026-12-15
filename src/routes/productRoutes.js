import { Router } from "express";
import { randomUUID } from "node:crypto";
import { products } from "../data/store.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/", (_req, res) => res.json({ products }));

router.get("/:id", (req, res) => {
  const product = products.find(item => item.id === req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ product });
});

router.post("/", auth, (req, res) => {
  const { name, description = "", price, image = "", category = "General" } = req.body;
  if (!name?.trim() || price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0) {
    return res.status(400).json({ message: "A product name and valid price are required" });
  }
  const product = {
    id: randomUUID(), name: name.trim(), description, price: Number(price),
    image, category, createdBy: req.user.id
  };
  products.unshift(product);
  res.status(201).json({ product });
});

router.put("/:id", auth, (req, res) => {
  const index = products.findIndex(item => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });
  const { name, description, price, image, category } = req.body;
  products[index] = {
    ...products[index],
    ...(name !== undefined ? { name: String(name).trim() } : {}),
    ...(description !== undefined ? { description } : {}),
    ...(price !== undefined && Number.isFinite(Number(price)) ? { price: Number(price) } : {}),
    ...(image !== undefined ? { image } : {}),
    ...(category !== undefined ? { category } : {})
  };
  res.json({ product: products[index] });
});

router.delete("/:id", auth, (req, res) => {
  const index = products.findIndex(item => item.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: "Product not found" });
  products.splice(index, 1);
  res.json({ message: "Product deleted" });
});

export default router;
