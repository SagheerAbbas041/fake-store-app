
import {
  ProductSchema,
  ProductListSchema,
  ProductCategoriesSchema,
  type Product,
} from "../schemas/product";

const BASE_URL = "/api";

// Convert external Fake Store image URLs into local proxy URLs
function getProxiedImageUrl(imageUrl: string): string {
  try {
    const url = new URL(imageUrl);

    if (
      url.hostname === "fakestoreapi.com" &&
      url.pathname.startsWith("/img/")
    ) {
      return `/product-images${url.pathname.slice(4)}${url.search}${url.hash}`;
    }

    return imageUrl;
  } catch {
    return imageUrl;
  }
}

// Apply image proxy to a product
function updateProductImage(product: Product): Product {
  return {
    ...product,
    image: getProxiedImageUrl(product.image),
  };
}

// Common API request function
async function request(url: string): Promise<unknown> {
  let response: Response;

  try {
    response = await fetch(url);
  } catch {
    throw new Error(
      "Network error. Please check your internet connection.",
    );
  }

  if (!response.ok) {
    throw new Error(
      `API request failed with status ${response.status}`,
    );
  }

  try {
    const data: unknown = await response.json();
    return data;
  } catch {
    throw new Error("The API returned invalid JSON data.");
  }
}

// Get all products
export async function getProducts(): Promise<Product[]> {
  const data = await request(`${BASE_URL}/products`);

  const result = ProductListSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      "Product list validation failed. API data is not in the expected format.",
    );
  }

  return result.data.map(updateProductImage);
}

// Get a single product by ID
export async function getProduct(id: number): Promise<Product> {
  const data = await request(`${BASE_URL}/products/${id}`);

  const result = ProductSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      "Product validation failed. Product data is not in the expected format.",
    );
  }

  return updateProductImage(result.data);
}

// Get all product categories
export async function getCategories(): Promise<string[]> {
  const data = await request(`${BASE_URL}/products/categories`);

  const result = ProductCategoriesSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      "Category validation failed. API data is not in the expected format.",
    );
  }

  return result.data;
}

// Get products by category
export async function getProductsByCategory(
  category: string,
): Promise<Product[]> {
  const encodedCategory = encodeURIComponent(category);

  const data = await request(
    `${BASE_URL}/products/category/${encodedCategory}`,
  );

  const result = ProductListSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      "Category products validation failed. API data is not in the expected format.",
    );
  }

  return result.data.map(updateProductImage);
}
