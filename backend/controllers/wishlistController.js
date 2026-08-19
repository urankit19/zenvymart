const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

exports.getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user._id }).populate("products", "name brand price images rating reviewCount stock");
    res.json({ success: true, data: wishlist || { user: req.user._id, products: [] } });
  } catch (error) { next(error); }
};

exports.toggleWishlist = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.productId, isActive: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    let wishlist = await Wishlist.findOne({ user: req.user._id });
    if (!wishlist) wishlist = await Wishlist.create({ user: req.user._id, products: [] });

    const exists = wishlist.products.some(id => id.toString() === req.params.productId);
    if (exists) wishlist.products = wishlist.products.filter(id => id.toString() !== req.params.productId);
    else wishlist.products.push(product._id);

    await wishlist.save();
    const populated = await Wishlist.findById(wishlist._id).populate("products", "name brand price images rating reviewCount stock");
    res.json({ success: true, message: exists ? "Removed from wishlist" : "Added to wishlist", data: populated });
  } catch (error) { next(error); }
};
