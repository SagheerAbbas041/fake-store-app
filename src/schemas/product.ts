import { z } from "zod";

// Product rating schema
export const ProductRatingSchema = z.object({
  rate: z.number(),
  count: z.number(),
});

// Complete product schema
export const ProductSchema = z.object({
  id: z.number(),
  title: z.string().min(1, "Product title is required"),
  price: z.number().nonnegative(),
  description: z.string(),
  category: z.string(),
  image: z.url(),
  rating: ProductRatingSchema.optional(),
});

// Product list schema
export const ProductListSchema = z.array(ProductSchema);

// Product categories response schema
export const ProductCategoriesSchema = z.array(z.string());

// Product form schema
// id and rating are not required when creating a product
export const ProductFormSchema = ProductSchema.omit({
  id: true,
  rating: true,
}).extend({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  price: z.number().positive("Price must be above 0"),
});

// TypeScript types generated from Zod schemas
export type Product = z.infer<typeof ProductSchema>;

export type ProductRating = z.infer<typeof ProductRatingSchema>;

export type ProductForm = z.infer<typeof ProductFormSchema>;

export type ProductList = z.infer<typeof ProductListSchema>;

export type ProductCategories = z.infer<typeof ProductCategoriesSchema>;
