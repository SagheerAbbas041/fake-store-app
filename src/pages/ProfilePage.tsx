import { Navigate, useNavigate } from "react-router-dom";

import { clearCart } from "../store/cartSlice";
import { logout } from "../store/authSlice";

import { useAppDispatch, useAppSelector } from "../store/hooks";

function ProfilePage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { token, user } = useAppSelector((state) => state.auth);

  // Protect profile page
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Handle logout
  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());

    navigate("/login", { replace: true });
  };

  return (
    <main className="profile-page">
      <div className="profile-card">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <span>👤</span>
          </div>

          <h2>My Profile</h2>

          <p>Manage your Fake Store account</p>
        </div>

        {/* Personal Information */}
        <section className="profile-section">
          <h3>Personal Information</h3>

          <div className="profile-details">
            <div className="profile-detail-item">
              <span className="profile-label">Full Name</span>
              <span className="profile-value">
                {user.name.firstname} {user.name.lastname}
              </span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-label">Email Address</span>
              <span className="profile-value">{user.email}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-label">Username</span>
              <span className="profile-value">{user.username}</span>
            </div>
          </div>
        </section>

        {/* Address Information */}
        <section className="profile-section">
          <h3>Address Information</h3>

          <div className="profile-details">
            <div className="profile-detail-item">
              <span className="profile-label">Street</span>
              <span className="profile-value">{user.address.street}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-label">House Number</span>
              <span className="profile-value">{user.address.number}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-label">City</span>
              <span className="profile-value">{user.address.city}</span>
            </div>

            <div className="profile-detail-item">
              <span className="profile-label">Zip Code</span>
              <span className="profile-value">{user.address.zipcode}</span>
            </div>
          </div>
        </section>

        {/* Logout Button */}
        <div className="profile-actions">
          <button
            type="button"
            className="profile-logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;
