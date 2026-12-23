import { z } from "zod";

// Individual cart product
export const CartProductSchema = z.object({
  productId: z.number(),
  quantity: z.number().int().positive(),
});

// Complete cart schema
export const CartSchema = z.object({
  id: z.number(),
  userId: z.number(),
  date: z.string(),
  products: z.array(CartProductSchema),
});

// Cart list schema
export const CartListSchema = z.array(CartSchema);

// TypeScript types
export type CartProduct = z.infer<typeof CartProductSchema>;

export type Cart = z.infer<typeof CartSchema>;

export type CartList = z.infer<typeof CartListSchema>;
