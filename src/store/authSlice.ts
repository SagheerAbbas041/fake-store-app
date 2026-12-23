
import {
  createAsyncThunk,
  createSlice,
} from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";

import {
  loginUser,
  getUsers,
  getUserById,
} from "../api/auth";

import type { LoginForm } from "../schemas/auth";
import type { User } from "../schemas/user";

// Authentication state
interface AuthState {
  token: string | null;
  user: User | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  token: null,
  user: null,
  loading: false,
  error: null,
};

// Login thunk
export const login = createAsyncThunk<
  { token: string; user: User },
  LoginForm,
  { rejectValue: string }
>(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      // 1. Login and receive token
      const loginResponse = await loginUser(
        credentials.username,
        credentials.password
      );

      // 2. Get users list
      const users = await getUsers();

      // 3. Find the logged-in user by username
      const matchedUser = users.find(
        (user) => user.username === credentials.username
      );

      if (!matchedUser) {
        return rejectWithValue(
          "Login succeeded, but the user profile could not be found."
        );
      }

      // 4. Fetch complete profile using user ID
      const user = await getUserById(matchedUser.id);

      // 5. Return token and user to Redux
      return {
        token: loginResponse.token,
        user,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Login failed. Please try again."
      );
    }
  }
);

// Authentication slice
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Logout
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.loading = false;
      state.error = null;
    },

    // Clear authentication error
    clearAuthError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(
        login.fulfilled,
        (
          state,
          action: PayloadAction<{
            token: string;
            user: User;
          }>
        ) => {
          state.loading = false;
          state.token = action.payload.token;
          state.user = action.payload.user;
          state.error = null;
        }
      )

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ?? "Unable to login.";
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;

export default authSlice.reducer;
