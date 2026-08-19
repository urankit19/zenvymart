const express = require("express");
const controller = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/logout", controller.logout);
router.get("/me", protect, controller.me);
router.patch("/profile", protect, controller.updateProfile);
router.post("/addresses", protect, controller.addAddress);
router.delete("/addresses/:addressId", protect, controller.deleteAddress);

module.exports = router;
