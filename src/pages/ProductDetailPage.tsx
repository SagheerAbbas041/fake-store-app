
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { fetchProductById } from "../store/productsSlice";
import {
  useAppDispatch,
  useAppSelector,
} from "../store/hooks";

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();

  const {
    selectedProduct: product,
    detailLoading,
    detailError,
  } = useAppSelector((state) => state.products);

  // Validate the product ID directly instead of using setState in useEffect.
  const productId = Number(id);

  const validationError =
    !id || !Number.isInteger(productId) || productId <= 0
      ? "Invalid product ID."
      : null;

  // Fetch product details through Redux.
 useEffect(() => {
  if (validationError) {
    return;
  }

  const request = dispatch(fetchProductById(productId));

  return () => {
    request.abort();
  };
}, [dispatch, productId, validationError]);

  // Invalid product ID
  if (validationError) {
    return (
      <div className="state-message error-message">
        <p>{validationError}</p>
        <Link to="/products" className="back-link">
          Back to Products
        </Link>
      </div>
    );
  }

  // Loading state
  if (detailLoading || !product) {
    if (!detailLoading && detailError) {
      return (
        <div className="state-message error-message">
          <p>{detailError}</p>
          <Link to="/products" className="back-link">
            Back to Products
          </Link>
        </div>
      );
    }

    if (!detailLoading && !product && !detailError) {
      return (
        <div className="state-message">
          <p>Loading product details...</p>
        </div>
      );
    }

    return (
      <div className="state-message">
        <p>Loading product details...</p>
      </div>
    );
  }

  // API error state
  if (detailError) {
    return (
      <div className="state-message error-message">
        <p>{detailError}</p>
        <Link to="/products" className="back-link">
          Back to Products
        </Link>
      </div>
    );
  }

  // Product details
  return (
    <div className="product-detail-page">
      <Link to="/products" className="back-link">
        &larr; Back to Products
      </Link>

      <div className="product-detail-card">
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

          <h2 className="detail-price">
            ${product.price.toFixed(2)}
          </h2>

          <p className="detail-description">
            {product.description}
          </p>

          {product.rating && (
            <p className="product-rating">
              Rating: {product.rating.rate} / 5
              {" "}({product.rating.count} reviews)
            </p>
          )}

          <p className="detail-note">
            Cart functionality will be added in Phase 6.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
