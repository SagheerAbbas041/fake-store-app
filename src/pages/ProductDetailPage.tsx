import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import type { Product } from "../schemas/product";

type RequestStatus = "loading" | "success" | "error";

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();

  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<RequestStatus>("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      const productId = Number(id);

      if (!id || !Number.isInteger(productId) || productId <= 0) {
        setError("Invalid product ID.");
        setStatus("error");
        return;
      }

      setStatus("loading");
      setError("");
      setProduct(null);

      try {
        const data = await getProduct(productId);

        if (!cancelled) {
          setProduct(data);
          setStatus("success");
        }
      } catch (error: unknown) {
        if (!cancelled) {
          const message =
            error instanceof Error ? error.message : "Unable to load product.";

          setError(message);
          setStatus("error");
        }
      }
    }

    void loadProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (status === "loading") {
    return (
      <main className="state-message">
        <p>Loading product details...</p>
      </main>
    );
  }

  if (status === "error") {
    return (
      <main className="state-message">
        <p className="error-message">{error}</p>
        <Link to="/products" className="back-link">
          Back to Products
        </Link>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="state-message">
        <p>Product not found.</p>
        <Link to="/products" className="back-link">
          Back to Products
        </Link>
      </main>
    );
  }

  return (
    <main className="product-detail-page">
      <Link to="/products" className="back-link">
        ← Back to Products
      </Link>

      <section className="product-detail-card">
        <div className="detail-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="detail-image"
          />
        </div>

        <div className="detail-information">
          <p className="product-category">{product.category}</p>

          <h1>{product.title}</h1>

          <p className="detail-price">${product.price.toFixed(2)}</p>

          <p className="detail-description">{product.description}</p>

          {product.rating && (
            <p className="product-rating">
              ★ {product.rating.rate} / 5 ({product.rating.count} reviews)
            </p>
          )}

          <p className="detail-note">
            Cart functionality will be implemented in a later phase.
          </p>
        </div>
      </section>
    </main>
  );
}

export default ProductDetailPage;
