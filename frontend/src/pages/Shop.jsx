import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, LoaderCircle } from "lucide-react";

import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProductGrid from "../components/product/ProductGrid";

import {
  getProducts,
  getCategories,
} from "../services/productService";

export default function Shop() {
  const [params] = useSearchParams();

  const search = params.get("search") || "";
  const initialCategory = params.get("category") || "all";

  const [category, setCategory] = useState(initialCategory);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);
  const [sort, setSort] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(6000);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [mobileFilter, setMobileFilter] = useState(false);

  /* -----------------------------
     LOAD CATEGORIES
  ----------------------------- */

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await getCategories();

        setCategories(response.data || []);
      } catch (error) {
        console.error(
          "Category loading error:",
          error
        );
      }
    };

    loadCategories();
  }, []);

  /* -----------------------------
     LOAD PRODUCTS
  ----------------------------- */

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const query = {
          search: search || undefined,
          maxPrice,
          sort,
          limit: 50,
        };

        /*
         * Backend category expects MongoDB ObjectId.
         * So only send category when it is a valid
         * MongoDB category ID.
         */

        if (category !== "all") {
          if (/^[0-9a-fA-F]{24}$/.test(category)) {
            query.category = category;
          } else {
            // Home page/category links use the category slug.
            query.categorySlug = category;
          }
        }

        const response = await getProducts(query);

        setProducts(
          response.data?.products || []
        );
      } catch (error) {
        console.error(
          "Product loading error:",
          error
        );

        setError(
          "Unable to load products. Please make sure the ZenvyMart backend is running."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [
    search,
    category,
    maxPrice,
    sort,
  ]);

  /* -----------------------------
     FILTER COMPONENT
  ----------------------------- */

  const Filters = () => (
    <div className="space-y-7">

      {/* Categories */}

      <div>
        <div className="mb-3 text-sm font-black">
          Category
        </div>

        <div className="grid gap-1">

          <button
            onClick={() =>
              setCategory("all")
            }
            className={`rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
              category === "all"
                ? "bg-violet-50 text-violet-700"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            All products
          </button>

          {categories.map((item) => (
            <button
              key={item._id}
              onClick={() =>
                setCategory(item._id)
              }
              className={`rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${
                category === item._id
                  ? "bg-violet-50 text-violet-700"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.icon} {item.name}
            </button>
          ))}

        </div>
      </div>

      {/* Price */}

      <div>
        <div className="mb-3 flex items-center justify-between text-sm font-black">
          <span>
            Maximum price
          </span>

          <span className="text-violet-600">
            ₹{maxPrice.toLocaleString("en-IN")}
          </span>
        </div>

        <input
          type="range"
          min="500"
          max="6000"
          step="100"
          value={maxPrice}
          onChange={(e) =>
            setMaxPrice(
              Number(e.target.value)
            )
          }
          className="w-full accent-violet-600"
        />
      </div>

    </div>
  );

  /* -----------------------------
     UI
  ----------------------------- */

  return (
    <>
      <Header />

      <main className="container-page py-10">

        {/* PAGE HEADER */}

        <div className="mb-8">

          <p className="text-xs font-black uppercase tracking-[.2em] text-violet-600">
            Collection
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight">
            Shop all products
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {loading
              ? "Loading products..."
              : `${products.length} products to explore`}
          </p>

        </div>

        {/* TOOLBAR */}

        <div className="flex items-center justify-between gap-4 border-y border-slate-200 py-4">

          <button
            onClick={() =>
              setMobileFilter(true)
            }
            className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-bold lg:hidden"
          >
            <SlidersHorizontal size={17} />
            Filters
          </button>

          <div className="ml-auto flex items-center gap-2 text-sm">

            <span className="hidden text-slate-500 sm:block">
              Sort by
            </span>

            <select
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 font-semibold outline-none"
            >
              <option value="newest">
                Newest
              </option>

              <option value="popular">
                Most popular
              </option>

              <option value="rating">
                Top rated
              </option>

              <option value="price_low">
                Price: low to high
              </option>

              <option value="price_high">
                Price: high to low
              </option>
            </select>

          </div>

        </div>

        {/* MAIN CONTENT */}

        <div className="mt-7 grid gap-8 lg:grid-cols-[220px_1fr]">

          {/* DESKTOP FILTER */}

          <aside className="hidden lg:block">
            <Filters />
          </aside>

          {/* PRODUCTS */}

          <div>

            {/* LOADING */}

            {loading && (
              <div className="grid min-h-80 place-items-center">

                <div className="flex items-center gap-3 text-sm font-bold text-slate-500">

                  <LoaderCircle
                    size={22}
                    className="animate-spin text-violet-600"
                  />

                  Loading products...

                </div>

              </div>
            )}

            {/* ERROR */}

            {!loading && error && (
              <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center">

                <h3 className="font-black text-red-700">
                  Unable to load products
                </h3>

                <p className="mt-2 text-sm text-red-600">
                  {error}
                </p>

              </div>
            )}

            {/* PRODUCTS */}

            {!loading &&
              !error &&
              products.length > 0 && (
                <ProductGrid
                  products={products}
                />
              )}

            {/* EMPTY */}

            {!loading &&
              !error &&
              products.length === 0 && (
                <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">

                  <h3 className="text-xl font-black">
                    No products found
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Try changing your category,
                    search or price filter.
                  </p>

                </div>
              )}

          </div>

        </div>

        {/* MOBILE FILTER */}

        {mobileFilter && (
          <div className="fixed inset-0 z-[70] lg:hidden">

            <div
              onClick={() =>
                setMobileFilter(false)
              }
              className="absolute inset-0 bg-slate-950/40"
            />

            <div className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white p-6">

              <div className="mb-6 flex items-center justify-between">

                <h2 className="text-lg font-black">
                  Filters
                </h2>

                <button
                  onClick={() =>
                    setMobileFilter(false)
                  }
                >
                  <X />
                </button>

              </div>

              <Filters />

            </div>

          </div>
        )}

      </main>

      <Footer />
    </>
  );
}