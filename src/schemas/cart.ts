import { z } from "zod";

// One product inside the cart
export const CartItemSchema = z.object({
  productId: z.number(),
  quantity: z.number().int().positive(),
});

// Complete cart schema
export const CartSchema = z.object({
  id: z.number(),
  userId: z.number(),
  date: z.string(),
  products: z.array(CartItemSchema),
});

// Cart list schema
export const CartListSchema = z.array(CartSchema);

// TypeScript types
export type CartItem = z.infer<typeof CartItemSchema>;
export type Cart = z.infer<typeof CartSchema>;
export type CartList = z.infer<typeof CartListSchema>;
