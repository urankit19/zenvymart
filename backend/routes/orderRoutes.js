const express = require("express");
const controller = require("../controllers/orderController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.use(protect);
router.post("/", controller.createOrder);
router.get("/mine", controller.getMyOrders);
router.get("/mine/:id", controller.getMyOrder);
router.patch("/mine/:id/cancel", controller.cancelOrder);
router.get("/admin/all", adminOnly, controller.adminOrders);
router.patch("/admin/:id", adminOnly, controller.adminUpdateOrder);

module.exports = router;
