
import {
  LoginResponseSchema,
  type LoginResponse,
} from "../schemas/auth";

import {
  UserListSchema,
  UserSchema,
  type User,
  type UserList,
} from "../schemas/user";

const BASE_URL = "/api";

// Common API response handler
async function handleResponse<T>(
  response: Response,
  schema: {
    parse: (data: unknown) => T;
  }
): Promise<T> {
  if (!response.ok) {
    throw new Error(
      `API Error: ${response.status} ${response.statusText}`
    );
  }

  const data: unknown = await response.json();

  try {
    return schema.parse(data);
  } catch {
    throw new Error("Invalid API response data");
  }
}

// Login API
export async function loginUser(
  username: string,
  password: string
): Promise<LoginResponse> {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username,
      password,
    }),
  });

  return handleResponse(response, LoginResponseSchema);
}

// Fetch all users
export async function getUsers(): Promise<UserList> {
  const response = await fetch(`${BASE_URL}/users`);

  return handleResponse(response, UserListSchema);
}

// Fetch one user by ID
export async function getUserById(
  id: number
): Promise<User> {
  const response = await fetch(`${BASE_URL}/users/${id}`);

  return handleResponse(response, UserSchema);
}
