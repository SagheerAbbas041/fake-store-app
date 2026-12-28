import { useEffect } from "react";

import { Navigate, NavLink, Route, Routes } from "react-router-dom";

import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import CartPage from "./pages/CartPage";
import AdminProductsPage from "./pages/AdminProductsPage";

import ProtectedRoute from "./components/ProtectedRoute";

import { logout } from "./store/authSlice";

import { clearCart, fetchUserCart } from "./store/cartSlice";

import { useAppDispatch, useAppSelector } from "./store/hooks";

function App() {
  const dispatch = useAppDispatch();

  const { token, user } = useAppSelector((state) => state.auth);

  // Load the logged-in user's cart
  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserCart(user.id));
    }
  }, [dispatch, user?.id]);

  // Logout handler
  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1>Fake Store</h1>

            <p>React + TypeScript E-Commerce Project</p>
          </div>

          <nav>
            <NavLink to="/products">Products</NavLink>

            {!token && <NavLink to="/login">Login</NavLink>}

            {token && user && (
              <>
                <NavLink to="/profile">Profile</NavLink>

                <NavLink to="/cart">Cart</NavLink>

                <NavLink to="/admin/products">Admin Products</NavLink>

                <button onClick={handleLogout}>Logout</button>
              </>
            )}
          </nav>
        </div>
      </header>

      <Routes>
        {/* Home */}
        <Route path="/" element={<Navigate to="/products" replace />} />

        {/* Public product pages */}
        <Route path="/products" element={<ProductsPage />} />

        <Route path="/products/category/:category" element={<ProductsPage />} />

        <Route path="/products/:id" element={<ProductDetailPage />} />

        {/* Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />

          <Route path="/cart" element={<CartPage />} />

          <Route path="/admin/products" element={<AdminProductsPage />} />
        </Route>

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </div>
  );
}

export default App;
