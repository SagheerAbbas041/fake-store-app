import {
  CartListSchema,
  CartSchema,
  type Cart,
  type CartItem,
  type CartList,
} from "../schemas/cart";

const BASE_URL = "/api";

// Common API response handler
async function handleResponse<T>(
  response: Response,
  schema: {
    parse: (data: unknown) => T;
  },
): Promise<T> {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const data: unknown = await response.json();

  try {
    return schema.parse(data);
  } catch {
    throw new Error("Invalid cart API response");
  }
}

// Get a user's carts
export async function getUserCarts(userId: number): Promise<CartList> {
  const response = await fetch(`${BASE_URL}/carts/user/${userId}`);

  return handleResponse(response, CartListSchema);
}

// Update an existing cart
export async function updateCart(
  cartId: number,
  userId: number,
  date: string,
  products: CartItem[],
): Promise<Cart> {
  const response = await fetch(`${BASE_URL}/carts/${cartId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId,
      date,
      products,
    }),
  });

  return handleResponse(response, CartSchema);
}
