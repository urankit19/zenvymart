const User = require("../models/User");
const Product = require("../models/Product");
const Order = require("../models/Order");
const Coupon = require("../models/Coupon");

exports.dashboard = async (req, res, next) => {
  try {
    const [customers, products, orders, revenue] = await Promise.all([
      User.countDocuments({ role: "customer", isActive: true }),
      Product.countDocuments({ isActive: true }),
      Order.countDocuments(),
      Order.aggregate([{ $match: { orderStatus: { $ne: "cancelled" } } }, { $group: { _id: null, total: { $sum: "$total" } } }])
    ]);

    res.json({
      success: true,
      data: {
        customers,
        products,
        orders,
        revenue: revenue[0]?.total || 0
      }
    });
  } catch (error) { next(error); }
};

exports.users = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) { next(error); }
};

exports.coupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json({ success: true, data: coupons });
  } catch (error) { next(error); }
};

exports.createCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.create({
      ...req.body,
      code: req.body.code.toUpperCase()
    });
    res.status(201).json({ success: true, message: "Coupon created", data: coupon });
  } catch (error) { next(error); }
};

exports.updateCoupon = async (req, res, next) => {
  try {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!coupon) return res.status(404).json({ success: false, message: "Coupon not found" });
    res.json({ success: true, message: "Coupon updated", data: coupon });
  } catch (error) { next(error); }
};
