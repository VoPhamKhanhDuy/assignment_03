import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Read products from file
const getProducts = () => {
  const data = fs.readFileSync(
    path.join(__dirname, "../public/products.json"),
    "utf-8"
  );
  return JSON.parse(data);
};

// Write products to file
const saveProducts = (data) => {
  fs.writeFileSync(
    path.join(__dirname, "../public/products.json"),
    JSON.stringify(data, null, 2)
  );
};

// GET all products
app.get("/api/products", (req, res) => {
  try {
    const data = getProducts();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// GET single product
app.get("/api/products/:id", (req, res) => {
  try {
    const data = getProducts();
    const product = data.products.find((p) => p.id === req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

// POST new product
app.post("/api/products", (req, res) => {
  try {
    const data = getProducts();
    const newProduct = {
      id: Date.now().toString(),
      ...req.body,
    };
    data.products.push(newProduct);
    saveProducts(data);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: "Failed to create product" });
  }
});

// PUT update product
app.put("/api/products/:id", (req, res) => {
  try {
    const data = getProducts();
    const index = data.products.findIndex((p) => p.id === req.params.id);
    if (index !== -1) {
      data.products[index] = { ...data.products[index], ...req.body };
      saveProducts(data);
      res.json(data.products[index]);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update product" });
  }
});

// DELETE product
app.delete("/api/products/:id", (req, res) => {
  try {
    const data = getProducts();
    const index = data.products.findIndex((p) => p.id === req.params.id);
    if (index !== -1) {
      data.products.splice(index, 1);
      saveProducts(data);
      res.json({ message: "Product deleted successfully" });
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to delete product" });
  }
});

app.listen(PORT, () => {
  console.log(`API Server running on http://localhost:${PORT}`);
});
