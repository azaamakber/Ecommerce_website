const express = require("express");

const router = express.Router();

const wishlistController = require("../controllers/wishlistController");

const {
    verifyToken
} = require("../middleware/adminMiddleware");

router.post(
    "/",
    verifyToken,
    wishlistController.addToWishlist
);

router.get(
    "/",
    verifyToken,
    wishlistController.getWishlist
);

router.delete(
    "/:id",
    verifyToken,
    wishlistController.removeWishlist
);

module.exports = router;