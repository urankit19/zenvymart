const Product = require("../models/Product");
const Category = require("../models/Category");

exports.getProducts = async (req, res, next) => {
  try {
    const {
      search, category, brand, minPrice = 0, maxPrice,
      sort = "newest", page = 1, limit = 12, featured
    } = req.query;

    const filter = { isActive: true };
    if (search) filter.$text = { $search: search };

    // Accept both a MongoDB category id and a category slug.
    // This keeps frontend links such as /shop?category=fashion working.
    const categoryValue = category || req.query.categorySlug;

    if (categoryValue) {
      const isObjectId = /^[0-9a-fA-F]{24}$/.test(String(categoryValue));

      if (isObjectId) {
        filter.category = categoryValue;
      } else {
        const categoryDoc = await Category.findOne({
          slug: String(categoryValue).toLowerCase(),
          isActive: true
        }).select("_id");

        if (!categoryDoc) {
          return res.json({
            success: true,
            data: {
              products: [],
              pagination: {
                page: 1,
                limit: Math.min(Math.max(Number(limit), 1), 50),
                total: 0,
                pages: 0
              }
            }
          });
        }

        filter.category = categoryDoc._id;
      }
    }

    if (brand) filter.brand = new RegExp(`^${brand}$`, "i");
    filter.price = { $gte: Number(minPrice) || 0 };
    if (maxPrice) filter.price.$lte = Number(maxPrice);
    if (featured === "true") filter.isFeatured = true;

    const sortMap = {
      newest: { createdAt: -1 },
      price_low: { price: 1 },
      price_high: { price: -1 },
      rating: { rating: -1 },
      popular: { reviewCount: -1 }
    };

    const pageNumber = Math.max(Number(page), 1);
    const pageSize = Math.min(Math.max(Number(limit), 1), 50);
    const skip = (pageNumber - 1) * pageSize;

    const [items, total] = await Promise.all([
      Product.find(filter).populate("category", "name slug").sort(sortMap[sort] || sortMap.newest).skip(skip).limit(pageSize),
      Product.countDocuments(filter)
    ]);

    res.json({
      success: true,
      data: {
        products: items,
        pagination: {
          page: pageNumber,
          limit: pageSize,
          total,
          pages: Math.ceil(total / pageSize)
        }
      }
    });
  } catch (error) { next(error); }
};

exports.getProduct = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true }).populate("category", "name slug");
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, data: product });
  } catch (error) { next(error); }
};

exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, message: "Product created", data: product });
  } catch (error) { next(error); }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product updated", data: product });
  } catch (error) { next(error); }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, message: "Product archived" });
  } catch (error) { next(error); }
};
