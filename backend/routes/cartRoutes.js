const express = require("express");

const router = express.Router();

const cartController = require("../controllers/cartController");

const {
    verifyToken
} = require("../middleware/adminMiddleware");

// Add Product
router.post(
    "/",
    verifyToken,
    cartController.addToCart
);

// Get Cart
router.get(
    "/",
    verifyToken,
    cartController.getCart
);

// Update Quantity
router.put(
    "/:id",
    verifyToken,
    cartController.updateCart
);

// Remove Item
router.delete(
    "/:id",
    verifyToken,
    cartController.removeFromCart
);

// Clear Cart
router.delete(
    "/",
    verifyToken,
    cartController.clearCart
);

module.exports = router;