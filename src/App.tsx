
import {
  Navigate,
  NavLink,
  Route,
  Routes,
} from "react-router-dom";

import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";

import ProtectedRoute from "./components/ProtectedRoute";

import { logout } from "./store/authSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "./store/hooks";

function App() {
  const dispatch = useAppDispatch();

  const { token, user } = useAppSelector(
    (state) => state.auth
  );

  const handleLogout = () => {
    dispatch(logout());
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

            {!token && (
              <NavLink to="/login">Login</NavLink>
            )}

            {token && user && (
              <>
                <NavLink to="/profile">Profile</NavLink>

                <button onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}

            {/* Cart and Admin links will be added
                when those pages are implemented. */}
          </nav>
        </div>
      </header>

      <Routes>
        <Route
          path="/"
          element={<Navigate to="/products" replace />}
        />

        <Route
          path="/products"
          element={<ProductsPage />}
        />

        <Route
          path="/products/category/:category"
          element={<ProductsPage />}
        />

        <Route
          path="/products/:id"
          element={<ProductDetailPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* Protected pages */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/profile"
            element={<ProfilePage />}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to="/products" replace />}
        />
      </Routes>
    </div>
  );
}

export default App;
