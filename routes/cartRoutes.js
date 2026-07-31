// routes/cartRoutes.js
//This file is the Routes part of the MVC architecture.
// Its only job is to define which URL should call which controller function.
const express = require('express'); 
const router = express.Router();    
const cartController = require('../controllers/cartController');

router.get('/:user_id', cartController.getCart);  
router.post('/:user_id', cartController.addItem);
router.delete('/:user_id', cartController.clearCart);

module.exports = router;
//Exports the router so it can be used in your main application.