const express = require("express");
const controller = require("../controllers/productController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", controller.getProducts);
router.get("/:id", controller.getProduct);
router.post("/", protect, adminOnly, controller.createProduct);
router.patch("/:id", protect, adminOnly, controller.updateProduct);
router.delete("/:id", protect, adminOnly, controller.deleteProduct);

module.exports = router;
