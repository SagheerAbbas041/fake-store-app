import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { fetchProductById } from "../store/productsSlice";
import { addProductToCart } from "../store/cartSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    items,
    createdProducts,
    updatedProducts,
    selectedProduct,
    detailLoading,
    detailError,
  } = useAppSelector((state) => state.products);

  const { token } = useAppSelector((state) => state.auth);

  const {
    updating,
    error: cartError,
    cart,
    loading: cartLoading,
  } = useAppSelector((state) => state.cart);

  // Validate product ID
  const productId = Number(id);

  const validationError =
    !id || !Number.isInteger(productId) || productId <= 0
      ? "Invalid product ID."
      : null;

  // Find the latest product in Redux first
  const cachedProduct =
    items.find((item) => item.id === productId) ??
    createdProducts.find((item) => item.id === productId) ??
    updatedProducts.find((item) => item.id === productId) ??
    null;

  // Use cached product first, otherwise use the API result
  const product =
    cachedProduct ??
    (selectedProduct?.id === productId ? selectedProduct : null);

  // Fetch only when product is not available in Redux
  useEffect(() => {
    if (validationError || cachedProduct) {
      return;
    }

    const request = dispatch(fetchProductById(productId));

    return () => {
      request.abort();
    };
  }, [dispatch, productId, validationError, cachedProduct]);

  // Add product to cart
  const handleAddToCart = () => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!cart) {
      return;
    }

    dispatch(addProductToCart(productId));
  };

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

  // Loading and error states
  if (!product) {
    if (detailLoading) {
      return (
        <div className="state-message">
          <p>Loading product details...</p>
        </div>
      );
    }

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

    return (
      <div className="state-message">
        <p>Loading product details...</p>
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

          <h2 className="detail-price">${product.price.toFixed(2)}</h2>

          <p className="detail-description">{product.description}</p>

          {product.rating && (
            <p className="product-rating">
              Rating: {product.rating.rate} / 5 ({product.rating.count} reviews)
            </p>
          )}

          {/* Add to Cart */}
          {token && !cart && cartLoading && <p>Loading your cart...</p>}

          <button
            className="add-to-cart-button"
            onClick={handleAddToCart}
            disabled={updating || (Boolean(token) && (!cart || cartLoading))}
          >
            {!token
              ? "Login to Add to Cart"
              : updating
                ? "Adding..."
                : "Add to Cart"}
          </button>

          {token && !cart && !cartLoading && (
            <p className="error-message">
              Your cart is not available. Please try again.
            </p>
          )}

          {cartError && (
            <p className="error-message" role="alert">
              {cartError}
            </p>
          )}

          {token && (
            <Link to="/cart" className="back-link">
              View Cart
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
