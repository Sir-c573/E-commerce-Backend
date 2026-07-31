// models/productModel.js
// Data-access layer for products.json

const { readJSON, writeJSON } = require('./fileHelper');

const FILE_NAME = 'products.json';

async function getAllProducts() {
  return readJSON(FILE_NAME);
}
// Get a single product by its ID
async function getProductById(id) {
  const products = await getAllProducts();
  return products.find((p) => p.id === Number(id));
}
// Create a new product with the specified details
async function createProduct(product) {
  const products = await getAllProducts();
// Generate a new product ID by finding the maximum existing ID and adding 1, or use 1 if there are no existing products
  const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
// Create a new product object with the provided details
  const newProduct = {
    id: newId,
    name: product.name,
    price: Number(product.price),
    stock_quantity: Number(product.stock_quantity)
  };
// Add the new product to the products array and write it back to the JSON file
  products.push(newProduct);
  await writeJSON(FILE_NAME, products);
  return newProduct;
}
// Update an existing product with the specified ID and updates
async function updateProduct(id, updates) {
  const products = await getAllProducts();
  const index = products.findIndex((p) => p.id === Number(id));
// If the product doesn't exist, return null
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    ...updates,
    id: products[index].id // id must never change
  };
// Write the updated products array back to the JSON file
  await writeJSON(FILE_NAME, products);
  return products[index];
}
// Delete a product by its ID
async function deleteProduct(id) {
  const products = await getAllProducts();// Find the index of the product with the specified ID
  const index = products.findIndex((p) => p.id === Number(id));

  if (index === -1) return false;
// Remove the product from the array and write the updated array back to the JSON file
  products.splice(index, 1);
  await writeJSON(FILE_NAME, products);
  return true;
}

/**
 * Reduces stock_quantity for a set of items after checkout.
 * @param {Array<{product_id:number, quantity:number}>} items
 * @throws if any product is missing or lacks sufficient stock
 */
async function reduceStock(items) {
  const products = await getAllProducts();

  // Validate first, so we never write a partially-updated file.
  for (const item of items) {  //Check if the product exists and has sufficient stock
    const product = products.find((p) => p.id === Number(item.product_id));
    if (!product) {
      throw new Error(`Product with id ${item.product_id} not found`);
    }
    if (product.stock_quantity < item.quantity) {
      throw new Error(`Insufficient stock for product "${product.name}"`);
    }
  }

  // Apply the reduction.
  for (const item of items) { //Reduce the stock quantity of the product by the specified quantity
    const product = products.find((p) => p.id === Number(item.product_id));
    product.stock_quantity -= item.quantity;  // Update the stock quantity
  }

  await writeJSON(FILE_NAME, products);
  return products;
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  reduceStock
};
