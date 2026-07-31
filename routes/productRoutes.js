// routes/productRoutes.js

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { identifyUser, requireAdmin } = require('../middleware/auth');

// Public
router.get('/', productController.getProducts);
router.get('/:id', productController.getProduct);

// Admin only
router.post('/', identifyUser, requireAdmin, productController.createProduct);
router.put('/:id', identifyUser, requireAdmin, productController.updateProduct);
router.delete('/:id', identifyUser, requireAdmin, productController.deleteProduct);

module.exports = router;
