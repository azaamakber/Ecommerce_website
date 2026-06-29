const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");
const upload = require("../middleware/upload");

const {
    verifyToken,
    isAdmin
} = require("../middleware/adminMiddleware");

// Get all products
router.get("/", productController.getProducts);

router.get("/search", productController.searchProducts);

router.get("/category/:id", productController.getProductsByCategory);

router.get("/latest", productController.getLatestProducts);

router.get("/page/all", productController.getPaginatedProducts);
// Get single product
router.get("/:id", productController.getProductById);

// Add product
router.post(
    "/",
    verifyToken,
    isAdmin,
    upload.single("image"),
    productController.addProduct
);

// Update product
router.put(
    "/:id",
    verifyToken,
    isAdmin,
    upload.single("image"),
    productController.updateProduct
);





// Delete product
router.delete(
    "/:id",
    verifyToken,
    isAdmin,
    productController.deleteProduct
);

module.exports = router;