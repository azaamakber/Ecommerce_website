const express = require("express");

const router = express.Router();

const reviewController = require("../controllers/reviewController");

const {
    verifyToken
} = require("../middleware/adminMiddleware");

// Add Review
router.post(
    "/",
    verifyToken,
    reviewController.addReview
);

// Get Reviews of Product
router.get(
    "/:product_id",
    reviewController.getReviews
);

// Delete Review
router.delete(
    "/:id",
    verifyToken,
    reviewController.deleteReview
);

module.exports = router;