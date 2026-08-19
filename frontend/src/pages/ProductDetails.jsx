import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductGrid from "../components/product/ProductGrid";
import { formatPrice, getProduct as getStaticProduct, products as staticProducts } from "../data/products";
import { getProduct, getProducts } from "../services/productService";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setProduct(null);
        setQty(1);

        // Home/search suggestions may still contain the original demo ids
        // (p1, p2, ...). Keep those working while API products use MongoDB ids.
        if (!/^[0-9a-fA-F]{24}$/.test(id)) {
          const localProduct = getStaticProduct(id);

          if (!localProduct) {
            throw new Error("Product not found");
          }

          setProduct(localProduct);
          setRelatedProducts(
            staticProducts
              .filter((item) => item.id !== localProduct.id)
              .slice(0, 4)
          );
          return;
        }

        const response = await getProduct(id);

        if (cancelled) return;

        const currentProduct = response.data;
        setProduct(currentProduct);

        // Load a small related-product set from the same category.
        try {
          const relatedResponse = await getProducts({
            category: currentProduct.categoryId || undefined,
            limit: 8,
          });

          if (!cancelled) {
            setRelatedProducts(
              (relatedResponse.data?.products || [])
                .filter((item) => item.id !== currentProduct.id)
                .slice(0, 4)
            );
          }
        } catch (relatedError) {
          console.error("Related products loading error:", relatedError);
          if (!cancelled) setRelatedProducts([]);
        }
      } catch (loadError) {
        console.error("Product details loading error:", loadError);

        if (!cancelled) {
          setError(
            loadError.response?.data?.message ||
              "Unable to load this product. Please make sure the backend is running."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    if (id) loadProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <>
        <Header />
        <main className="container-page grid min-h-[60vh] place-items-center py-16">
          <div className="flex items-center gap-3 text-sm font-bold text-slate-500">
            <LoaderCircle
              size={22}
              className="animate-spin text-violet-600"
            />
            Loading product...
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <main className="container-page flex min-h-[60vh] items-center justify-center py-16">
          <div className="max-w-md rounded-3xl border border-red-200 bg-red-50 p-8 text-center">
            <h1 className="text-2xl font-black text-red-700">
              Product not found
            </h1>
            <p className="mt-2 text-sm text-red-600">
              {error || "This product is no longer available."}
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex rounded-2xl bg-slate-950 px-6 py-3 text-sm font-bold text-white"
            >
              Back to shop
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const oldPrice = product.oldPrice || product.price;
  const discount =
    oldPrice > product.price
      ? Math.round((1 - product.price / oldPrice) * 100)
      : 0;

  const maxQty = Math.max(product.stock || 0, 1);

  return (
    <>
      <Header />

      <main className="container-page py-8">
        <div className="mb-6 text-xs font-semibold text-slate-400">
          <Link to="/" className="hover:text-violet-600">
            Home
          </Link>{" "}
          /{" "}
          <Link to="/shop" className="hover:text-violet-600">
            Shop
          </Link>{" "}
          / <span className="text-slate-600">{product.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[32px] bg-white">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
          </div>

          <div className="py-2">
            <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">
              {product.brand}
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-3">
              <span className="flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-sm font-bold text-emerald-700">
                <Star size={14} fill="currentColor" />
                {product.rating}
              </span>
              <span className="text-sm text-slate-500">
                {product.reviews.toLocaleString()} reviews
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-end gap-3">
              <span className="text-3xl font-black">
                {formatPrice(product.price)}
              </span>

              {oldPrice > product.price && (
                <>
                  <del className="text-slate-400">
                    {formatPrice(oldPrice)}
                  </del>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 leading-7 text-slate-600">
              {product.description}
            </p>

            <div className="my-7 h-px bg-slate-200" />

            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">Quantity</span>

              <div className="flex items-center rounded-xl border">
                <button
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  className="p-3"
                  disabled={product.stock <= 0}
                >
                  <Minus size={16} />
                </button>

                <span className="w-10 text-center text-sm font-bold">
                  {qty}
                </span>

                <button
                  onClick={() =>
                    setQty((value) => Math.min(maxQty, value + 1))
                  }
                  className="p-3"
                  disabled={product.stock <= 0 || qty >= maxQty}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                disabled={product.stock <= 0}
                onClick={() => addToCart(product, qty)}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-violet-600 px-6 py-4 font-black text-white shadow-lg shadow-violet-200 hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
              >
                <ShoppingBag size={19} />
                {product.stock > 0 ? "Add to cart" : "Out of stock"}
              </button>

              <button
                onClick={() => setLiked((value) => !value)}
                className={`grid size-14 place-items-center rounded-2xl border ${
                  liked
                    ? "border-violet-200 bg-violet-50 text-violet-600"
                    : "border-slate-200"
                }`}
                aria-label="Add to wishlist"
              >
                <Heart fill={liked ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                [Truck, "Fast delivery"],
                [RotateCcw, "Easy returns"],
                [ShieldCheck, "Secure pay"],
              ].map(([Icon, text]) => (
                <div
                  key={text}
                  className="rounded-2xl bg-slate-50 p-4 text-center"
                >
                  <Icon
                    className="mx-auto text-violet-600"
                    size={20}
                  />
                  <p className="mt-2 text-xs font-bold">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-6 text-2xl font-black">
              You may also like
            </h2>
            <ProductGrid products={relatedProducts} />
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
