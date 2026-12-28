import { useState } from "react";

import ProductForm from "../components/ProductForm";

import {
  createNewProduct,
  updateExistingProduct,
  deleteExistingProduct,
} from "../store/productsSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

import type {
  Product,
  ProductForm as ProductFormData,
} from "../schemas/product";

function AdminProductsPage() {
  const dispatch = useAppDispatch();

  const { items, createLoading, updateLoading, deleteLoading, crudError } =
    useAppSelector((state) => state.products);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  function handleAddProduct() {
    setEditingProduct(null);
    setShowForm(true);
  }

  function handleEditProduct(product: Product) {
    setEditingProduct(product);
    setShowForm(true);
  }

  function handleCancel() {
    setShowForm(false);
    setEditingProduct(null);
  }

  async function handleSubmit(product: ProductFormData) {
    try {
      if (editingProduct) {
        await dispatch(
          updateExistingProduct({
            id: editingProduct.id,
            product,
          }),
        ).unwrap();
      } else {
        await dispatch(createNewProduct(product)).unwrap();
      }

      handleCancel();
    } catch {
      // Redux stores the error in crudError.
    }
  }

  async function handleDelete(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    try {
      await dispatch(deleteExistingProduct(id)).unwrap();
    } catch {
      // Redux stores the error in crudError.
    }
  }

  return (
    <main className="admin-products-page">
      <div className="admin-products-header">
        <div>
          <h2>Admin Products</h2>
          <p>Manage your store products</p>
        </div>

        {!showForm && (
          <button onClick={handleAddProduct}>+ Add New Product</button>
        )}
      </div>

      {crudError && <p className="form-error">{crudError}</p>}

      {showForm && (
        <section className="admin-product-form-section">
          <h3>{editingProduct ? "Edit Product" : "Add New Product"}</h3>

          <ProductForm
            key={editingProduct?.id ?? "new-product"}
            initialProduct={editingProduct}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isSubmitting={createLoading || updateLoading}
          />
        </section>
      )}

      <section className="admin-products-list">
        <h3>Products ({items.length})</h3>

        {items.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="admin-products-table-wrapper">
            <table className="admin-products-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {items.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>

                    <td>{product.title}</td>

                    <td>${product.price.toFixed(2)}</td>

                    <td>{product.category}</td>

                    <td>
                      <div className="admin-product-actions">
                        <button onClick={() => handleEditProduct(product)}>
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(product.id)}
                          disabled={deleteLoading}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminProductsPage;
