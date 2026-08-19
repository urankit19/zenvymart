import api from "./api";

const normalizeProduct = (product) => ({
  id: product._id,
  name: product.name,
  brand: product.brand,
  category: product.category?.slug || "",
  categoryId: product.category?._id || "",
  price: product.price,
  oldPrice: product.compareAtPrice || product.price,
  rating: product.rating || 0,
  reviews: product.reviewCount || 0,
  badge: product.badge || "",
  image: product.images?.[0] || "",
  images: product.images || [],
  colors: product.colors || [],
  sizes: product.sizes || [],
  stock: product.stock || 0,
  description: product.description || "",
  sku: product.sku || "",
});

export const getProducts = async (params = {}) => {
  const response = await api.get("/products", {
    params,
  });

  return {
    ...response.data,
    data: {
      ...response.data.data,
      products: response.data.data.products.map(normalizeProduct),
    },
  };
};

export const getProduct = async (id) => {
  const response = await api.get(`/products/${id}`);

  return {
    ...response.data,
    data: normalizeProduct(response.data.data),
  };
};

export const getCategories = async () => {
  const response = await api.get("/categories");

  return {
    ...response.data,
    data: response.data.data,
  };
};