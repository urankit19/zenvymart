const express = require("express");
const controller = require("../controllers/cartController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.get("/", controller.getCart);
router.post("/", controller.addToCart);
router.patch("/:productId", controller.updateCartItem);
router.delete("/:productId", controller.removeCartItem);
router.delete("/", controller.clearCart);

module.exports = router;
