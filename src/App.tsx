import { Navigate, Route, Routes } from "react-router-dom";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div>
            <h1>Fake Store</h1>
            <p>React + TypeScript E-Commerce Project</p>
          </div>

          <nav>
            <a href="/products">Products</a>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />

        <Route path="/products" element={<ProductsPage />} />

        <Route path="/products/category/:category" element={<ProductsPage />} />

        <Route path="/products/:id" element={<ProductDetailPage />} />

        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </div>
  );
}

export default App;
