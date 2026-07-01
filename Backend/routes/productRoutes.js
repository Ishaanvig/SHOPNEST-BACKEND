
const express = require("express");
const multer = require("multer");

const { protect } = require("../middleware/authMiddleware.js");
const { admin } = require("../middleware/adminMiddleware.js");

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
} = require("../controller/productController.js");

const router = express.Router();

const upload = multer({ dest: "uploads/",});

// Get all products
router.get("/", getProducts);

// Create product
router.post( "/",protect,admin,upload.single("image"),createProduct);

// Get single product
router.get("/:id", getProductById);

// Update product
router.put( "/:id", protect, admin, upload.single("image"), updateProduct);

// Delete product
router.delete( "/:id", protect, admin, deleteProduct);

module.exports = router;