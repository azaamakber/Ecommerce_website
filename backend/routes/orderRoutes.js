const express = require("express");

const router = express.Router();

const orderController = require("../controllers/orderController");


const {
    verifyToken,
    isAdmin
} = require("../middleware/adminMiddleware");


// ===============================
// Customer Routes
// ===============================

// Place Order
router.post(
    "/",
    verifyToken,
    orderController.placeOrder
);


// Get Logged-in User Orders
router.get(
    "/:id",
    verifyToken,
    orderController.getOrderDetails
);

router.get(
    "/my-orders",
    verifyToken,
    orderController.getMyOrders
);


// ===============================
// Admin Routes
// ===============================

// Get All Orders


router.get(
    "/",
    verifyToken,
    isAdmin,
    orderController.getAllOrders
);

router.put(
    "/:id/status",
    verifyToken,
    isAdmin,
    orderController.updateOrderStatus
);
// Update Order Status
router.put(
    "/:id",
    verifyToken,
    isAdmin,
    orderController.updateOrderStatus
);

// Delete Order
router.delete(
    "/:id",
    verifyToken,
    isAdmin,
    orderController.deleteOrder
);

module.exports = router;