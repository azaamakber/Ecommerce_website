const express = require("express");

const router = express.Router();

const dashboardController = require("../controllers/dashboardController");

const {
    verifyToken,
    isAdmin
} = require("../middleware/adminMiddleware");

// Dashboard Route
router.get(
    "/",
    verifyToken,
    isAdmin,
    dashboardController.getDashboard
);

module.exports = router;