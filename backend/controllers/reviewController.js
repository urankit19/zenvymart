const Review = require("../models/Review");
const Product = require("../models/Product");

const recalculateRating = async (productId) => {
  const result = await Review.aggregate([
    { $match: { product: productId, isApproved: true } },
    { $group: { _id: "$product", average: { $avg: "$rating" }, count: { $sum: 1 } } }
  ]);

  const rating = result[0] || { average: 0, count: 0 };
  await Product.findByIdAndUpdate(productId, {
    rating: Number(rating.average.toFixed(1)),
    reviewCount: rating.count
  });
};

exports.getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ product: req.params.productId, isApproved: true })
      .populate("user", "name avatar")
      .sort({ createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (error) { next(error); }
};

exports.createReview = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.productId);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    const review = await Review.create({
      product: product._id,
      user: req.user._id,
      rating: req.body.rating,
      title: req.body.title,
      comment: req.body.comment
    });

    await recalculateRating(product._id);
    const populated = await review.populate("user", "name avatar");
    res.status(201).json({ success: true, message: "Review submitted", data: populated });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "You have already reviewed this product" });
    next(error);
  }
};

exports.deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findOne({ _id: req.params.id, user: req.user._id });
    if (!review) return res.status(404).json({ success: false, message: "Review not found" });
    const productId = review.product;
    await review.deleteOne();
    await recalculateRating(productId);
    res.json({ success: true, message: "Review deleted" });
  } catch (error) { next(error); }
};
