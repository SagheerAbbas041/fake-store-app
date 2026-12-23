
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { LoginFormSchema } from "../schemas/auth";
import type { LoginForm } from "../schemas/auth";

import { login } from "../store/authSlice";
import {
  useAppDispatch,
  useAppSelector,
} from "../store/hooks";

function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { token, loading, error } = useAppSelector(
    (state) => state.auth
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [validationError, setValidationError] =
    useState("");

  // Already logged in
  if (token) {
    return <Navigate to="/profile" replace />;
  }

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setValidationError("");

    const credentials: LoginForm = {
      username: username.trim(),
      password,
    };

    // Validate with Zod
    const result = LoginFormSchema.safeParse(credentials);

    if (!result.success) {
      setValidationError(
        result.error.issues[0]?.message ??
          "Please enter valid login details."
      );
      return;
    }

    try {
      await dispatch(login(result.data)).unwrap();

      navigate("/profile");
    } catch {
      // Redux stores and displays the error
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <h2>Welcome Back</h2>

        <p>Login to your Fake Store account</p>

        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username">Username</label>

            <input
              id="username"
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
            />
          </div>

          {validationError && (
            <p role="alert" className="error-message">
              {validationError}
            </p>
          )}

          {error && (
            <p role="alert" className="error-message">
              {error}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default LoginPage;
