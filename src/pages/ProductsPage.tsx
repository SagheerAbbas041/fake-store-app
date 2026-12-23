
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  fetchProducts,
  fetchCategories,
  fetchProductsByCategory,
} from "../store/productsSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "../store/hooks";

type SortOption = "default" | "low-high" | "high-low";

function ProductsPage() {
  const { category } = useParams<{ category: string }>();

  const dispatch = useAppDispatch();

  // Read products and request states from Redux
  const {
    items: products,
    categories,
    productsLoading,
    categoriesLoading,
    productsError,
    categoriesError,
  } = useAppSelector((state) => state.products);

  // Local UI states
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("default");

  // Fetch products whenever category changes
  useEffect(() => {
    const request = category
      ? dispatch(fetchProductsByCategory(category))
      : dispatch(fetchProducts());

    return () => {
      request.abort();
    };
  }, [dispatch, category]);

  // Fetch categories
  useEffect(() => {
    const request = dispatch(fetchCategories());

    return () => {
      request.abort();
    };
  }, [dispatch]);

  // Search products by title
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  // Sort products by price
  const sortedProducts = [...filteredProducts];

  if (sort === "low-high") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high-low") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <main className="products-page">
      <div className="products-heading">
        <div>
          <h2>Our Products</h2>
          <p>Explore products from Fake Store API.</p>
        </div>
      </div>

      <section className="category-section">
        <h3>Categories</h3>

        <div className="category-buttons">
          <Link
            to="/products"
            className={`category-button ${!category ? "active" : ""}`}
          >
            All Products
          </Link>

          {categoriesLoading && <span>Loading categories...</span>}

          {categoriesError && (
            <p className="error-message">{categoriesError}</p>
          )}

          {categories.map((item) => (
            <Link
              key={item}
              to={`/products/category/${encodeURIComponent(item)}`}
              className={`category-button ${
                category === item ? "active" : ""
              }`}
            >
              {item}
            </Link>
          ))}
        </div>
      </section>

      <section className="product-controls">
        <input
          type="search"
          placeholder="Search products by title..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search products"
        />

        <select
          value={sort}
          onChange={(event) =>
            setSort(event.target.value as SortOption)
          }
          aria-label="Sort products by price"
        >
          <option value="default">Default sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </section>

      {productsLoading && (
        <div className="state-message">
          <p>Loading products...</p>
        </div>
      )}

      {!productsLoading && productsError && (
        <div className="state-message">
          <p className="error-message">{productsError}</p>
        </div>
      )}

      {!productsLoading &&
        !productsError &&
        sortedProducts.length === 0 && (
          <div className="state-message">
            <p>No products found.</p>
          </div>
        )}

      {!productsLoading &&
        !productsError &&
        sortedProducts.length > 0 && (
          <section className="product-grid">
            {sortedProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <Link to={`/products/${product.id}`}>
                  <div className="product-image-container">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="product-image"
                    />
                  </div>

                  <div className="product-information">
                    <p className="product-category">
                      {product.category}
                    </p>

                    <h3>{product.title}</h3>

                    <p className="product-price">
                      ${product.price.toFixed(2)}
                    </p>

                    {product.rating && (
                      <p className="product-rating">
                        ★ {product.rating.rate} (
                        {product.rating.count} reviews)
                      </p>
                    )}

                    <span className="view-product">
                      View Details
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </section>
        )}
    </main>
  );
}

export default ProductsPage;
