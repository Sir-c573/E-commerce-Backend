// routes/orderRoutes.js

const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.get('/:user_id', orderController.getOrders);
router.post('/:user_id', orderController.checkout);

module.exports = router;
