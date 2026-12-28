import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  fetchUserCart,
  changeCartQuantity,
  removeCartItem,
} from "../store/cartSlice";

import { fetchProducts } from "../store/productsSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

function CartPage() {
  const dispatch = useAppDispatch();

  const { user } = useAppSelector((state) => state.auth);

  const { cart, loading, updating, error } = useAppSelector(
    (state) => state.cart,
  );

  const products = useAppSelector((state) => state.products.items);

  // Load products
  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, products.length]);

  // Load logged-in user's cart
  useEffect(() => {
    if (user?.id && !cart) {
      dispatch(fetchUserCart(user.id));
    }
  }, [dispatch, user?.id, cart]);

  // Cart loading
  if (loading) {
    return (
      <main className="cart-page">
        <div className="cart-loading">
          <div className="cart-spinner"></div>
          <h2>Loading Your Cart</h2>
          <p>Please wait while we load your products...</p>
        </div>
      </main>
    );
  }

  // Cart loading error
  if (error && !cart) {
    return (
      <main className="cart-page">
        <div className="cart-error">
          <h2>Unable to Load Cart</h2>
          <p role="alert">{error}</p>

          <button
            type="button"
            onClick={() => {
              if (user?.id) {
                dispatch(fetchUserCart(user.id));
              }
            }}
          >
            Try Again
          </button>
        </div>
      </main>
    );
  }

  // Empty cart
  if (!cart || cart.products.length === 0) {
    return (
      <main className="cart-page">
        <div className="cart-heading">
          <h2>My Shopping Cart</h2>
          <p>Review your selected products before checkout.</p>
        </div>

        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>

          <h2>Your Cart is Empty</h2>

          <p>Looks like you haven't added any products to your cart yet.</p>

          <Link to="/products" className="continue-shopping-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  // Match cart product IDs with store products
  const cartProducts = cart.products.flatMap((item) => {
    const product = products.find((product) => product.id === item.productId);

    if (!product) {
      return [];
    }

    return [
      {
        ...product,
        quantity: item.quantity,
      },
    ];
  });

  // Calculate cart totals
  const total = cartProducts.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const totalItems = cartProducts.reduce((sum, item) => sum + item.quantity, 0);

  // Product information is still loading
  if (cartProducts.length === 0 && cart.products.length > 0) {
    return (
      <main className="cart-page">
        <div className="cart-loading">
          <div className="cart-spinner"></div>
          <h2>Loading Product Details</h2>
          <p>Please wait while we load your cart products...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      {/* Page Heading */}
      <div className="cart-heading">
        <div>
          <h2>My Shopping Cart</h2>

          <p>
            You have {totalItems} {totalItems === 1 ? "item" : "items"} in your
            cart.
          </p>
        </div>

        <Link to="/products" className="cart-back-link">
          Continue Shopping
        </Link>
      </div>

      {/* Update Error */}
      {error && (
        <p role="alert" className="cart-error-message">
          {error}
        </p>
      )}

      <div className="cart-layout">
        {/* Cart Products */}
        <section className="cart-products-section">
          <div className="cart-section-heading">
            <h3>Cart Items</h3>
            <span>{totalItems} items</span>
          </div>

          <div className="cart-items">
            {cartProducts.map((item) => (
              <article className="cart-item" key={item.id}>
                {/* Product Image */}
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>

                {/* Product Details */}
                <div className="cart-item-details">
                  <h3>{item.title}</h3>

                  <p className="cart-product-price">${item.price.toFixed(2)}</p>

                  <div className="cart-item-bottom">
                    {/* Quantity Controls */}
                    <div className="cart-quantity">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        disabled={updating || item.quantity <= 1}
                        onClick={() =>
                          dispatch(
                            changeCartQuantity({
                              productId: item.id,
                              quantity: item.quantity - 1,
                            }),
                          )
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        disabled={updating}
                        onClick={() =>
                          dispatch(
                            changeCartQuantity({
                              productId: item.id,
                              quantity: item.quantity + 1,
                            }),
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    {/* Remove Product */}
                    <button
                      type="button"
                      className="cart-remove-button"
                      disabled={updating}
                      onClick={() => dispatch(removeCartItem(item.id))}
                    >
                      Remove
                    </button>
                  </div>

                  {/* Product Subtotal */}
                  <p className="cart-item-subtotal">
                    Subtotal:{" "}
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Order Summary */}
        <aside className="cart-summary">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Total Products</span>
            <span>{totalItems}</span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-total">
            <span>Total Amount</span>
            <strong>${total.toFixed(2)}</strong>
          </div>

          <p className="summary-note">
            Final order and payment processing are not available yet.
          </p>

          <Link to="/products" className="summary-shopping-button">
            Continue Shopping
          </Link>
        </aside>
      </div>

      {updating && (
        <p className="cart-updating-message">Updating your cart...</p>
      )}
    </main>
  );
}

export default CartPage;
