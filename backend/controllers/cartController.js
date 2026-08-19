const Cart = require("../models/Cart");
const Product = require("../models/Product");

const getPopulatedCart = (userId) => Cart.findOne({ user: userId }).populate("items.product", "name brand price images stock");

exports.getCart = async (req, res, next) => {
  try {
    const cart = await getPopulatedCart(req.user._id);
    res.json({ success: true, data: cart || { user: req.user._id, items: [] } });
  } catch (error) { next(error); }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findOne({ _id: productId, isActive: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

    const item = cart.items.find(i => i.product.toString() === productId);
    const newQuantity = (item?.quantity || 0) + Number(quantity);

    if (newQuantity > product.stock) return res.status(400).json({ success: false, message: "Requested quantity exceeds stock" });

    if (item) item.quantity = newQuantity;
    else cart.items.push({ product: productId, quantity: Number(quantity) });

    await cart.save();
    const populated = await getPopulatedCart(req.user._id);
    res.json({ success: true, message: "Cart updated", data: populated });
  } catch (error) { next(error); }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const item = cart.items.find(i => i.product.toString() === req.params.productId);
    if (!item) return res.status(404).json({ success: false, message: "Cart item not found" });

    const product = await Product.findById(req.params.productId);
    const quantity = Number(req.body.quantity);

    if (!Number.isInteger(quantity) || quantity < 1) return res.status(400).json({ success: false, message: "Quantity must be at least 1" });
    if (quantity > product.stock) return res.status(400).json({ success: false, message: "Requested quantity exceeds stock" });

    item.quantity = quantity;
    await cart.save();
    res.json({ success: true, message: "Cart item updated", data: await getPopulatedCart(req.user._id) });
  } catch (error) { next(error); }
};

exports.removeCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter(i => i.product.toString() !== req.params.productId);
    await cart.save();
    res.json({ success: true, message: "Item removed", data: await getPopulatedCart(req.user._id) });
  } catch (error) { next(error); }
};

exports.clearCart = async (req, res, next) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] }, { upsert: true });
    res.json({ success: true, message: "Cart cleared", data: { items: [] } });
  } catch (error) { next(error); }
};
