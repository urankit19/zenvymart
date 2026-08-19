export const categories = [
  { id: "fashion", name: "Fashion", icon: "👗", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80" },
  { id: "electronics", name: "Electronics", icon: "🎧", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=800&q=80" },
  { id: "beauty", name: "Beauty", icon: "✨", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80" },
  { id: "home-living", name: "Home & Living", icon: "🏠", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" },
  { id: "sports", name: "Sports", icon: "🏃", image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80" },
  { id: "accessories", name: "Accessories", icon: "⌚", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80" }
];

export const products = [
  {
    id: "p1", name: "AirFlex Pro Wireless Headphones", brand: "Soundcore", category: "electronics",
    price: 2999, oldPrice: 4999, rating: 4.7, reviews: 1842, badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    colors: ["Black", "Silver"], stock: 32,
    description: "Premium over-ear wireless headphones with adaptive noise cancellation, deep bass and up to 40 hours of battery life."
  },
  {
    id: "p2", name: "Aero Knit Everyday Sneakers", brand: "UrbanStep", category: "fashion",
    price: 1899, oldPrice: 3299, rating: 4.6, reviews: 923, badge: "20% OFF",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    colors: ["Red", "Black", "White"], stock: 21,
    description: "Lightweight everyday sneakers designed with breathable knit fabric and a cushioned sole."
  },
  {
    id: "p3", name: "Minimalist Smart Watch S2", brand: "NovaTech", category: "accessories",
    price: 3499, oldPrice: 5999, rating: 4.5, reviews: 671, badge: "New",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    colors: ["Graphite", "Rose Gold"], stock: 17,
    description: "A sleek AMOLED smartwatch with health tracking, notifications, workout modes and a seven-day battery."
  },
  {
    id: "p4", name: "CloudSoft Oversized Hoodie", brand: "Northline", category: "fashion",
    price: 1499, oldPrice: 2499, rating: 4.8, reviews: 1204, badge: "Trending",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    colors: ["Charcoal", "Cream", "Olive"], stock: 44,
    description: "A heavyweight relaxed-fit hoodie with brushed fleece interior for a soft premium feel."
  },
  {
    id: "p5", name: "GlowLab Vitamin C Serum", brand: "GlowLab", category: "beauty",
    price: 699, oldPrice: 999, rating: 4.4, reviews: 532, badge: "Popular",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&q=85",
    colors: ["30ml"], stock: 56,
    description: "Lightweight daily serum formulated with vitamin C and skin-loving ingredients for a brighter-looking complexion."
  },
  {
    id: "p6", name: "Nordic Ceramic Table Lamp", brand: "CasaForma", category: "home-living",
    price: 1299, oldPrice: 1999, rating: 4.6, reviews: 318, badge: "Editor's Pick",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    colors: ["Ivory", "Sand"], stock: 18,
    description: "Warm ambient lighting in a timeless ceramic silhouette that works beautifully on bedside tables and desks."
  },
  {
    id: "p7", name: "Everyday Performance Backpack", brand: "Trailmark", category: "accessories",
    price: 1199, oldPrice: 1899, rating: 4.7, reviews: 487, badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
    colors: ["Black", "Navy"], stock: 29,
    description: "Water-resistant 22L backpack with laptop sleeve, organizer pockets and comfortable padded straps."
  },
  {
    id: "p8", name: "PulseRun Training Shoes", brand: "MotionX", category: "sports",
    price: 2399, oldPrice: 3999, rating: 4.6, reviews: 765, badge: "Hot Deal",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    colors: ["Black", "Blue"], stock: 25,
    description: "Responsive training shoes with a stable heel and lightweight cushioning for daily workouts."
  }
];

export const formatPrice = (value) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);

export const getProduct = (id) => products.find((product) => product.id === id);
