require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const Category = require("./models/Category");
const Product = require("./models/Product");

const categories = [
  { name: "Fashion", slug: "fashion", icon: "👗", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80" },
  { name: "Electronics", slug: "electronics", icon: "🎧", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80" },
  { name: "Beauty", slug: "beauty", icon: "✨", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
  { name: "Home & Living", slug: "home-living", icon: "🏠", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" },
  { name: "Sports", slug: "sports", icon: "🏃", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80" },
  { name: "Accessories", slug: "accessories", icon: "⌚", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" }
];

const productSeed = [
  ["AirFlex Pro Wireless Headphones","airflex-pro-wireless-headphones","Soundcore","Electronics",2999,4999,32,"Bestseller","https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"],
  ["Aero Knit Everyday Sneakers","aero-knit-everyday-sneakers","UrbanStep","Fashion",1899,3299,21,"20% OFF","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"],
  ["Minimalist Smart Watch S2","minimalist-smart-watch-s2","NovaTech","Accessories",3499,5999,17,"New","https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"],
  ["CloudSoft Oversized Hoodie","cloudsoft-oversized-hoodie","Northline","Fashion",1499,2499,44,"Trending","https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85"],
  ["GlowLab Vitamin C Serum","glowlab-vitamin-c-serum","GlowLab","Beauty",699,999,56,"Popular","https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85"],
  ["Nordic Ceramic Table Lamp","nordic-ceramic-table-lamp","CasaForma","Home & Living",1299,1999,18,"Editor's Pick","https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85"],
  ["Everyday Performance Backpack","everyday-performance-backpack","Trailmark","Accessories",1199,1899,29,"Top Rated","https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"],
  ["PulseRun Training Shoes","pulserun-training-shoes","MotionX","Sports",2399,3999,25,"Hot Deal","https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"]
];

const run = async () => {
  await connectDB();

  await User.deleteMany({});
  await Category.deleteMany({});
  await Product.deleteMany({});

  const createdCategories = await Category.insertMany(categories);
  const categoryMap = Object.fromEntries(createdCategories.map(c => [c.name, c._id]));

  const products = productSeed.map(([name,slug,brand,category,price,compareAtPrice,stock,badge,image], index) => ({
    name, slug, brand,
    category: categoryMap[category],
    description: `Premium ${name.toLowerCase()} designed for modern everyday use.`,
    images: [image],
    price, compareAtPrice, stock, badge,
    sku: `ZV-SKU-${String(index + 1).padStart(4, "0")}`,
    rating: [4.7,4.6,4.5,4.8,4.4,4.6,4.7,4.6][index],
    reviewCount: [1842,923,671,1204,532,318,487,765][index],
    isFeatured: index < 4,
    colors: ["Black", "White"]
  }));

  await Product.insertMany(products);

  await User.create({
    name: "ZenvyMart Admin",
    email: "admin@zenvymart.com",
    password: "Admin@12345",
    role: "admin"
  });

  await User.create({
    name: "Demo Customer",
    email: "customer@zenvymart.com",
    password: "Customer@12345",
    role: "customer"
  });

  console.log("Database seeded successfully.");
  console.log("Admin: admin@zenvymart.com / Admin@12345");
  console.log("Customer: customer@zenvymart.com / Customer@12345");

  await mongoose.connection.close();
};

run().catch(async error => {
  console.error(error);
  await mongoose.connection.close();
  process.exit(1);
});
