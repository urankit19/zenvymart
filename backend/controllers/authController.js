const User = require("../models/User");
const { generateToken, setAuthCookie } = require("../utils/generateToken");

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  avatar: user.avatar,
  role: user.role,
  addresses: user.addresses
});

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: "Name, email and password are required" });

    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ success: false, message: "Email is already registered" });

    const user = await User.create({ name, email, password, phone });
    setAuthCookie(res, generateToken(user._id));

    res.status(201).json({ success: true, message: "Account created", data: publicUser(user) });
  } catch (error) { next(error); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() }).select("+password");
    if (!user || !user.isActive || !(await user.comparePassword(password || ""))) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    setAuthCookie(res, generateToken(user._id));
    res.json({ success: true, message: "Login successful", data: publicUser(user) });
  } catch (error) { next(error); }
};

exports.logout = async (req, res) => {
  res.clearCookie("zenvymart_token");
  res.json({ success: true, message: "Logged out successfully" });
};

exports.me = async (req, res) => {
  res.json({ success: true, data: publicUser(req.user) });
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, avatar } = req.body;
    const user = await User.findByIdAndUpdate(req.user._id, { name, phone, avatar }, { new: true, runValidators: true });
    res.json({ success: true, message: "Profile updated", data: publicUser(user) });
  } catch (error) { next(error); }
};

exports.addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (req.body.isDefault) user.addresses.forEach(a => { a.isDefault = false; });
    user.addresses.push(req.body);
    await user.save();
    res.status(201).json({ success: true, message: "Address added", data: user.addresses });
  } catch (error) { next(error); }
};

exports.deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    user.addresses = user.addresses.filter(a => a._id.toString() !== req.params.addressId);
    await user.save();
    res.json({ success: true, message: "Address deleted", data: user.addresses });
  } catch (error) { next(error); }
};
