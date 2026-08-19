const express = require("express");
const controller = require("../controllers/adminController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.use(protect, adminOnly);
router.get("/dashboard", controller.dashboard);
router.get("/users", controller.users);
router.get("/coupons", controller.coupons);
router.post("/coupons", controller.createCoupon);
router.patch("/coupons/:id", controller.updateCoupon);

module.exports = router;
