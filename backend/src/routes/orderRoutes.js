const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

router.post('/checkout', orderController.checkout);
router.get('/orders', orderController.getOrderHistory);
router.get('/orders/:id', orderController.getOrderById);

module.exports = router;
