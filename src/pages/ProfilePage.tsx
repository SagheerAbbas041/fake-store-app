
import { Navigate, useNavigate } from "react-router-dom";

import {
  logout,
} from "../store/authSlice";

import {
  useAppDispatch,
  useAppSelector,
} from "../store/hooks";

function ProfilePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { token, user } = useAppSelector(
    (state) => state.auth
  );

  // Protect profile page
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <main className="profile-page">
      <div className="profile-card">
        <h2>My Profile</h2>

        <div className="profile-details">
          <p>
            <strong>Name:</strong>{" "}
            {user.name.firstname} {user.name.lastname}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Username:</strong> {user.username}
          </p>

          <h3>Address</h3>

          <p>
            <strong>Street:</strong> {user.address.street}
          </p>

          <p>
            <strong>Number:</strong> {user.address.number}
          </p>

          <p>
            <strong>City:</strong> {user.address.city}
          </p>

          <p>
            <strong>Zip Code:</strong> {user.address.zipcode}
          </p>
        </div>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </main>
  );
}

export default ProfilePage;
