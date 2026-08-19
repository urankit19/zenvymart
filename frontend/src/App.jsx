import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import NotFound from "./pages/NotFound";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import AdminProducts from "./admin/AdminProducts";
import AdminOrders from "./admin/AdminOrders";
import AdminUsers from "./admin/AdminUsers";
import AdminCoupons from "./admin/AdminCoupons";
import AdminAnalytics from "./admin/AdminAnalytics";
import AdminSettings from "./admin/AdminSettings";
import AddProduct from "./admin/AddProduct";
import AnimatedPage from "./components/common/AnimatedPage";

const wrap = (page) => <AnimatedPage>{page}</AnimatedPage>;

export default function App() {
  return (
    <Routes>
      <Route path="/" element={wrap(<Home />)} />
      <Route path="/shop" element={wrap(<Shop />)} />
      <Route path="/product/:id" element={wrap(<ProductDetails />)} />
      <Route path="/cart" element={wrap(<Cart />)} />
      <Route path="/checkout" element={wrap(<Checkout />)} />
      <Route path="/login" element={wrap(<Login />)} />
      <Route path="/register" element={wrap(<Register />)} />
      <Route path="/orders" element={wrap(<Orders />)} />
      <Route path="/profile" element={wrap(<Profile />)} />
      <Route path="/wishlist" element={wrap(<Wishlist />)} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<AddProduct />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="coupons" element={<AdminCoupons />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
