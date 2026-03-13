import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";

import EraHomePage from "./pages/EraHomePage";
import EraProductsPage from "./pages/EraProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccessPage";
import MyOrdersPage from "./pages/MyOrdersPage";
import AdminStockPage from "./pages/AdminStockPage";
import AdminAddProduct from "./pages/AdminAddProduct";




const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<EraHomePage />} />
        <Route path="/era/:eraName" element={<EraProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/cart"
          element={
            <PrivateRoute>
              <CartPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/checkout"
          element={
            <PrivateRoute>
              <CheckoutPage />
            </PrivateRoute>
          }
        />

        <Route
  path="/my-orders"
  element={
    <PrivateRoute>
      <MyOrdersPage />
    </PrivateRoute>
  }
/>

        <Route
          path="/order-success"
          element={<OrderSuccessPage />}
        />


<Route path="/admin/stock" element={<AdminStockPage />} />

<Route path="/admin/add-product" element={<AdminAddProduct />} />
<Route path="/admin" element={<AdminStockPage />} />

      </Routes>
    </>
  );
};

export default App;