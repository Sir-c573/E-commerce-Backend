// controllers/productController.js

const productModel = require('../models/productModel');

// GET /api/products
async function getProducts(req, res, next) { // Get all products
  try {
    const products = await productModel.getAllProducts();
    return res.status(200).json(products); // Return the list of products as JSON
  } catch (err) {  
    next(err);// Pass unexpected errors to the error middleware
  }
}

// GET /api/products/:id
async function getProduct(req, res, next) {   // Get a single product by its ID
  try {
    const product = await productModel.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    return res.status(200).json(product);
  } catch (err) {
    next(err);
  }
}

// POST /api/products (Admin only)
async function createProduct(req, res, next) {  // Create a new product with the specified details
  try {
    const { name, price, stock_quantity } = req.body;

    if (!name || price === undefined || stock_quantity === undefined) {
      return res.status(400).json({ error: 'name, price and stock_quantity are required' });
    }

    if (isNaN(Number(price)) || isNaN(Number(stock_quantity))) {
      return res.status(400).json({ error: 'price and stock_quantity must be numbers' });
    }

    const product = await productModel.createProduct({ name, price, stock_quantity });
    return res.status(201).json({ message: 'Product created', product });
  } catch (err) {
    next(err);
  }
}

// PUT /api/products/:id (Admin only)
async function updateProduct(req, res, next) {
  try {  
    // Validate input and prepare updates object
    const updates = {};
    const { name, price, stock_quantity } = req.body;  

    if (name !== undefined) updates.name = name;
    if (price !== undefined) {
      if (isNaN(Number(price))) return res.status(400).json({ error: 'price must be a number' });
      updates.price = Number(price);
    }
    if (stock_quantity !== undefined) {
      if (isNaN(Number(stock_quantity))) {
        return res.status(400).json({ error: 'stock_quantity must be a number' });
      }
      updates.stock_quantity = Number(stock_quantity);
    }

    const updated = await productModel.updateProduct(req.params.id, updates);

    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.status(200).json({ message: 'Product updated', product: updated });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/products/:id (Admin only)
async function deleteProduct(req, res, next) {
  try {  // Delete a product by its ID
    const deleted = await productModel.deleteProduct(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: 'Product not found' });
    }

    return res.status(200).json({ message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
};
