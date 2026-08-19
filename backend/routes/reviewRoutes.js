const express = require("express");
const controller = require("../controllers/reviewController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/product/:productId", controller.getReviews);
router.post("/product/:productId", protect, controller.createReview);
router.delete("/:id", protect, controller.deleteReview);

module.exports = router;
