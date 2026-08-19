const express = require("express");
const controller = require("../controllers/categoryController");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", controller.getCategories);
router.post("/", protect, adminOnly, controller.createCategory);
router.patch("/:id", protect, adminOnly, controller.updateCategory);
router.delete("/:id", protect, adminOnly, controller.deleteCategory);

module.exports = router;
