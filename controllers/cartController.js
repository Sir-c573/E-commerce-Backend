// controllers/cartController.js



// Import the models needed by this controller.
const cartModel = require('../models/cartModel');
const productModel = require('../models/productModel');
const userModel = require('../models/userModel');

// GET /api/cart/:user_id
async function getCart(req, res, next) {
  try {
    const { user_id } = req.params;

    const user = await userModel.getUserById(user_id); // Check if the user exists.
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Get the user's cart.
    const cart = await cartModel.getCartByUserId(user_id);
    return res.status(200).json(cart || { user_id: Number(user_id), items: [] });
  } catch (err) {


     // Pass unexpected errors to the error middleware.
    next(err);
  }
}

// POST /api/cart/:user_id
// Body: { product_id, quantity }
async function addItem(req, res, next) {
  try {
    const { user_id } = req.params;     // Get user_id from URL.
    const { product_id, quantity } = req.body; // Get product_id and quantity from request body.

    if (!product_id || quantity === undefined) {
      return res.status(400).json({ error: 'product_id and quantity are required' });
    }


     // Quantity must be greater than 0.
    if (isNaN(Number(quantity)) || Number(quantity) <= 0) {
      return res.status(400).json({ error: 'quantity must be a positive number' });
    }

    const user = await userModel.getUserById(user_id);  // Check if the user exists.
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const product = await productModel.getProductById(product_id); // Check if the product exists.
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    if (product.stock_quantity < Number(quantity)) { // Check if the requested quantity exceeds available stock.
      return res.status(400).json({ error: 'Insufficient stock available' });
    }

    // Add or update the item in the user's cart.
    const cart = await cartModel.addOrUpdateItem(user_id, product_id, quantity);
    return res.status(200).json({ message: 'Item added/updated in cart', cart });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/cart/:user_id
async function clearCart(req, res, next) {
  try { // Get user_id from URL parameters
    const { user_id } = req.params;
// Check if the user exists
    const user = await userModel.getUserById(user_id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
// Clear the user's cart
    const cart = await cartModel.clearCart(user_id);
// If the cart was already empty, return a message indicating that
    if (!cart) {
      return res.status(200).json({ message: 'Cart was already empty' });
    }
// Return a success message along with the cleared cart
    return res.status(200).json({ message: 'Cart cleared', cart });
  } catch (err) {
    next(err);
  }
}

module.exports = { getCart, addItem, clearCart };