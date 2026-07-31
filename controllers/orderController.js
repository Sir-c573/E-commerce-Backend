// controllers/orderController.js

const cartModel = require('../models/cartModel');
const productModel = require('../models/productModel');
const orderModel = require('../models/orderModel');
const userModel = require('../models/userModel');

// GET /api/orders/:user_id
async function getOrders(req, res, next) {
  try {
    const { user_id } = req.params;
// Check if the user exists
    const user = await userModel.getUserById(user_id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const orders = await orderModel.getOrdersByUserId(user_id);
    return res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
}

// POST /api/orders/:user_id
// Checkout: creates an order from the current cart, reduces stock, clears the cart.
async function checkout(req, res, next) {
  try {
    const { user_id } = req.params;

    const user = await userModel.getUserById(user_id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
// Get the user's cart and ensure it has items to checkout
    const cart = await cartModel.getCartByUserId(user_id);

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty, nothing to checkout' });
    }

    // Resolve product details and validate stock availability.
    const orderItems = [];
    let totalPrice = 0;
// Loop through each item in the cart to validate and prepare order items
    for (const item of cart.items) {
      const product = await productModel.getProductById(item.product_id);

      if (!product) {
        return res.status(404).json({ error: `Product with id ${item.product_id} no longer exists` });
      }
// Check if the requested quantity exceeds available stock
      if (product.stock_quantity < item.quantity) {
        return res.status(400).json({
          error: `Insufficient stock for "${product.name}". Available: ${product.stock_quantity}, requested: ${item.quantity}`
        });
      }

      orderItems.push({
        product_id: product.id,
        name: product.name,
        quantity: item.quantity,
        price: product.price
      });

      totalPrice += product.price * item.quantity;
    }

    // Reduce stock (this itself re-validates and throws if something changed concurrently).
    await productModel.reduceStock(
      orderItems.map((i) => ({ product_id: i.product_id, quantity: i.quantity }))
    );

    // Create the order record.
    const order = await orderModel.createOrder(user_id, orderItems, Number(totalPrice.toFixed(2)));

    // Clear the cart now that checkout succeeded.
    await cartModel.clearCart(user_id);

    return res.status(201).json({ message: 'Order placed successfully', order });
  } catch (err) {
    next(err);
  }
}

module.exports = { getOrders, checkout };
