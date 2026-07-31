// models/orderModel.js
// Data-access layer for orders.json

const { readJSON, writeJSON } = require('./fileHelper');

const FILE_NAME = 'orders.json';

async function getAllOrders() {  // Opens orders.json, reads all orders, and returns them as an array
  return readJSON(FILE_NAME);
}


// Get all orders for a specific user by their user ID
async function getOrdersByUserId(userId) {
  const orders = await getAllOrders();
  return orders.filter((o) => o.user_id === Number(userId));
}
// Create a new order for a user with the specified items and total price
async function createOrder(userId, items, totalPrice) {
  const orders = await getAllOrders();
// Generate a new order ID by finding the maximum existing ID and adding 1, or use 1 if there are no existing orders
  const newId = orders.length > 0 ? Math.max(...orders.map((o) => o.id)) + 1 : 1;
// Create a new order object with them
  const newOrder = {
    id: newId,
    user_id: Number(userId),
    items, // [{ product_id, quantity, price }]
    total_price: totalPrice,
    created_at: new Date().toISOString()
  };
// Add the new order to the orders array and write it back to the JSON file
  orders.push(newOrder);
  await writeJSON(FILE_NAME, orders);
  return newOrder;
}

module.exports = {
  getAllOrders,
  getOrdersByUserId,
  createOrder
};
