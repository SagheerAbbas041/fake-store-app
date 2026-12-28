import { useState } from "react";
import type { FormEvent } from "react";

import {
  ProductFormSchema,
  type Product,
  type ProductForm,
} from "../schemas/product";

interface ProductFormProps {
  initialProduct?: Product | null;
  onSubmit: (product: ProductForm) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

interface FormValues {
  title: string;
  price: string;
  description: string;
  category: string;
  image: string;
}

type FormErrors = Partial<Record<keyof ProductForm, string>>;

const emptyForm: FormValues = {
  title: "",
  price: "",
  description: "",
  category: "",
  image: "",
};

function getOriginalImageUrl(image: string): string {
  if (image.startsWith("/product-images/")) {
    return image.replace("/product-images/", "https://fakestoreapi.com/img/");
  }

  return image;
}

function getInitialFormValues(product?: Product | null): FormValues {
  if (!product) {
    return { ...emptyForm };
  }

  return {
    title: product.title,
    price: String(product.price),
    description: product.description,
    category: product.category,
    image: getOriginalImageUrl(product.image),
  };
}

function ProductFormComponent({
  initialProduct = null,
  onSubmit,
  onCancel,
  isSubmitting = false,
}: ProductFormProps) {
  const [formData, setFormData] = useState<FormValues>(() =>
    getInitialFormValues(initialProduct),
  );

  const [errors, setErrors] = useState<FormErrors>({});

  function handleChange(field: keyof FormValues, value: string) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = ProductFormSchema.safeParse({
      ...formData,
      price: Number(formData.price),
    });

    if (!result.success) {
      const nextErrors: FormErrors = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof ProductForm;

        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      });

      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit(result.data);
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="product-title">Product Title</label>

        <input
          id="product-title"
          type="text"
          value={formData.title}
          onChange={(event) => handleChange("title", event.target.value)}
          placeholder="Enter product title"
          required
        />

        {errors.title && <p className="form-error">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="product-price">Price</label>

        <input
          id="product-price"
          type="number"
          min="0.01"
          step="0.01"
          value={formData.price}
          onChange={(event) => handleChange("price", event.target.value)}
          placeholder="Enter product price"
          required
        />

        {errors.price && <p className="form-error">{errors.price}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="product-description">Description</label>

        <textarea
          id="product-description"
          value={formData.description}
          onChange={(event) => handleChange("description", event.target.value)}
          placeholder="Enter product description"
          rows={4}
          required
        />

        {errors.description && (
          <p className="form-error">{errors.description}</p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="product-category">Category</label>

        <input
          id="product-category"
          type="text"
          value={formData.category}
          onChange={(event) => handleChange("category", event.target.value)}
          placeholder="e.g. electronics"
          required
        />

        {errors.category && <p className="form-error">{errors.category}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="product-image">Image URL</label>

        <input
          id="product-image"
          type="url"
          value={formData.image}
          onChange={(event) => handleChange("image", event.target.value)}
          placeholder="https://example.com/image.jpg"
          required
        />

        {errors.image && <p className="form-error">{errors.image}</p>}
      </div>

      <div className="product-form-actions">
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Saving..."
            : initialProduct
              ? "Update Product"
              : "Add Product"}
        </button>

        <button type="button" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProductFormComponent;
