import Product from "../models/Product.js";

//CREATE PRODUCT

export async function createProduct(req, res) {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }

    const { name, description, price, era, stock, category, image } = req.body;

    const newProduct = new Product({
      name,
      slug: name.toLowerCase().replace(/ /g, "-"),
      description,
      price,
      era,
      stock,
      category,
      image,
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);

  } catch (error) {
    console.error("Error in createProduct", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//GET PRODUCTS 

export async function getProducts(req, res) {
  try {
    const { era } = req.query;

    const filter = {};
    if (era) filter.era = era;

    const products = await Product.find(filter);

    res.status(200).json(products);

  } catch (error) {
    console.error("Error in getProducts", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//GET PRODUCT BY ID

export async function getProductById(req, res) {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);

  } catch (error) {
    console.error("Error in getProductById", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//UPDATE PRODUCT 

export async function updateProduct(req, res) {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Admin access only" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after" }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);

  } catch (error) {
    console.error("Error in updateProduct", error);
    res.status(500).json({ message: "Internal server error" });
  }
}


//DELETE PRODUCT

export async function deleteProduct(req, res) {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (req.user.role !== "admin") {
  return res.status(403).json({ message: "Admin access only" });
}
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted" });

  } catch (error) {
    console.error("Error in deleteProduct", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

//UPDATE STOCK (ADMIN)

export async function updateStock(req, res) {
  try {
    const { quantity } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { $inc: { stock: quantity } },
      { returnDocument: "after" }
    );

    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(updatedProduct);

  } catch (error) {
    console.error("Error in updateStock", error);
    res.status(500).json({ message: "Internal server error" });
  }
}