import { z } from "zod";

// Login request validation
export const LoginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

// Login API response validation
export const LoginResponseSchema = z.object({
  token: z.string().min(1, "Token is required"),
});

// TypeScript types
export type LoginInput = z.infer<typeof LoginSchema>;

export type LoginResponse = z.infer<typeof LoginResponseSchema>;
