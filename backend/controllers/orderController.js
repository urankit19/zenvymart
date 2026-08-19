const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");
const Coupon = require("../models/Coupon");

exports.createOrder = async (req, res, next) => {
  const session = await Product.startSession();

  try {
    let createdOrder;

    await session.withTransaction(async () => {
      const cart = await Cart.findOne({ user: req.user._id }).populate("items.product").session(session);
      if (!cart || !cart.items.length) throw Object.assign(new Error("Your cart is empty"), { statusCode: 400 });

      const items = [];
      let subtotal = 0;

      for (const item of cart.items) {
        const product = await Product.findById(item.product._id).session(session);
        if (!product || !product.isActive) throw Object.assign(new Error("A product in your cart is unavailable"), { statusCode: 400 });
        if (product.stock < item.quantity) throw Object.assign(new Error(`${product.name} does not have enough stock`), { statusCode: 400 });

        items.push({
          product: product._id,
          name: product.name,
          image: product.images[0] || "",
          price: product.price,
          quantity: item.quantity
        });

        subtotal += product.price * item.quantity;
        product.stock -= item.quantity;
        await product.save({ session });
      }

      let discount = 0;
      let couponCode = "";

      if (req.body.couponCode) {
        const code = req.body.couponCode.toUpperCase();
        const coupon = await Coupon.findOne({ code, isActive: true, startsAt: { $lte: new Date() }, expiresAt: { $gte: new Date() } }).session(session);
        if (!coupon) throw Object.assign(new Error("Invalid or expired coupon"), { statusCode: 400 });
        if (subtotal < coupon.minimumOrder) throw Object.assign(new Error(`Minimum order for this coupon is ₹${coupon.minimumOrder}`), { statusCode: 400 });
        if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) throw Object.assign(new Error("Coupon usage limit reached"), { statusCode: 400 });

        discount = coupon.type === "percentage"
          ? subtotal * coupon.value / 100
          : coupon.value;

        if (coupon.maximumDiscount > 0) discount = Math.min(discount, coupon.maximumDiscount);
        discount = Math.min(discount, subtotal);
        coupon.usedCount += 1;
        await coupon.save({ session });
        couponCode = coupon.code;
      }

      const shippingFee = subtotal - discount >= 999 ? 0 : 79;
      const total = subtotal + shippingFee - discount;

      const order = await Order.create([{
        user: req.user._id,
        items,
        shippingAddress: req.body.shippingAddress,
        paymentMethod: req.body.paymentMethod || "cod",
        paymentStatus: req.body.paymentMethod === "cod" ? "pending" : "pending",
        subtotal,
        shippingFee,
        discount,
        total,
        couponCode
      }], { session });

      createdOrder = order[0];
      cart.items = [];
      await cart.save({ session });
    });

    const populated = await Order.findById(createdOrder._id).populate("items.product", "name images");
    res.status(201).json({ success: true, message: "Order placed successfully", data: populated });
  } catch (error) {
    next(error);
  } finally {
    await session.endSession();
  }
};

exports.getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) { next(error); }
};

exports.getMyOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id }).populate("items.product", "name images");
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order });
  } catch (error) { next(error); }
};

exports.cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, user: req.user._id });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    if (!["processing", "confirmed"].includes(order.orderStatus)) return res.status(400).json({ success: false, message: "This order can no longer be cancelled" });

    order.orderStatus = "cancelled";
    await order.save();
    res.json({ success: true, message: "Order cancelled", data: order });
  } catch (error) { next(error); }
};

exports.adminOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json({ success: true, data: orders });
  } catch (error) { next(error); }
};

exports.adminUpdateOrder = async (req, res, next) => {
  try {
    const allowed = ["processing", "confirmed", "shipped", "out_for_delivery", "delivered", "cancelled"];
    if (!allowed.includes(req.body.orderStatus)) return res.status(400).json({ success: false, message: "Invalid order status" });

    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: req.body.orderStatus, paymentStatus: req.body.paymentStatus }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, message: "Order updated", data: order });
  } catch (error) { next(error); }
};
