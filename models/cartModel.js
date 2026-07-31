// models/cartModel.js
// Data-access layer for carts.json
// Structure: [{ user_id: 1, items: [{ product_id: 1, quantity: 2 }] }, ...]




// Import helper functions for reading and writing JSON files.
const { readJSON, writeJSON } = require('./fileHelper');


const FILE_NAME = 'carts.json';

async function getAllCarts() {   //Opens carts.json Reads all carts Returns them as an array
  return readJSON(FILE_NAME);
}

async function getCartByUserId(userId) { //Reads every cart.Searches for the cart whose user_id matches the given ID.Returns only that cart.
  const carts = await getAllCarts();
  return carts.find((c) => c.user_id === Number(userId));
}

async function addOrUpdateItem(userId, productId, quantity) {
  const carts = await getAllCarts();  //reads every cart
  let cart = carts.find((c) => c.user_id === Number(userId));   //finds user cart

  if (!cart) {
    cart = { user_id: Number(userId), items: [] };  //if cart does not exist, create 
    carts.push(cart);
  }

  //Look for the product. returns mathching one e.g by product_id
  const existingItem = cart.items.find((i) => i.product_id === Number(productId));

  if (existingItem) {
    existingItem.quantity = Number(quantity);
  } else {
    cart.items.push({ product_id: Number(productId), quantity: Number(quantity) });
  }  //adds an item

  await writeJSON(FILE_NAME, carts);  //updates JSON file with the new cart data
  return cart;
}

async function clearCart(userId) {   //Remove every item from a user's cart
  const carts = await getAllCarts();
  const index = carts.findIndex((c) => c.user_id === Number(userId));

  if (index === -1) {   //if cart does not exist, return null
    return null;
  }

  carts[index].items = [];
  await writeJSON(FILE_NAME, carts); // Save changes.
  return carts[index];
}

module.exports = { //exports the functions to be used in other files
  getAllCarts,
  getCartByUserId,
  addOrUpdateItem,
  clearCart
};
