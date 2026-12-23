import { z } from "zod";

// User name schema
export const UserNameSchema = z.object({
  firstname: z.string(),
  lastname: z.string(),
});

// User address schema
export const UserAddressSchema = z.object({
  city: z.string(),
  street: z.string(),
  number: z.number(),
  zipcode: z.string(),

  geolocation: z.object({
    lat: z.string(),
    long: z.string(),
  }),
});

// Complete user schema
export const UserSchema = z.object({
  id: z.number(),
  email: z.email(),
  username: z.string(),
  password: z.string(),
  name: UserNameSchema,
  address: UserAddressSchema,
  phone: z.string(),
});

// Users list schema
export const UserListSchema = z.array(UserSchema);

// TypeScript types
export type UserName = z.infer<typeof UserNameSchema>;

export type UserAddress = z.infer<typeof UserAddressSchema>;

export type User = z.infer<typeof UserSchema>;

export type UserList = z.infer<typeof UserListSchema>;
