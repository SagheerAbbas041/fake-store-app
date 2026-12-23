
import { z } from "zod";

// Login form validation
export const LoginFormSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

// Login API response validation
// Fake Store API returns only a token
export const LoginResponseSchema = z.object({
  token: z.string().min(1, "Token is required"),
});

// TypeScript types
export type LoginForm = z.infer<typeof LoginFormSchema>;
export type LoginResponse = z.infer<typeof LoginResponseSchema>;
