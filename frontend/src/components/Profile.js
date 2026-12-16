
import { useEffect, useState } from "react";
import { apiGet, apiPut } from "../utils/api";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const data = await apiGet("/api/profile");
        setUser(data);
      } catch (error) {
        alert("Unable to load profile");
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (
      newPassword.length < 8 ||
      !/[A-Z]/.test(newPassword) ||
      !/[a-z]/.test(newPassword) ||
      !/[0-9]/.test(newPassword) ||
      !/[@$!%*?&]/.test(newPassword)
    ) {
      alert(
        "Password must contain at least 8 characters, uppercase, lowercase, number and special character."
      );
      return;
    }

    try {
      setUpdating(true);

      const data = await apiPut("/api/profile/change-password", {
        currentPassword,
        newPassword,
      });

      alert(data.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      alert(error.message || "Unable to change password");
    } finally {
      setUpdating(false);
    }
  };

  const inputStyle = {
    backgroundColor: "#ffffff",
    color: "#212529",
    border: "1px solid #ced4da",
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-2 text-white">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center text-white py-5">
        <h5>Profile unavailable</h5>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div
        className="mx-auto rounded-4 shadow-lg p-4 p-md-5"
        style={{
          maxWidth: "600px",
          backgroundColor: "rgba(255,255,255,0.92)",
          border: "1px solid rgba(255,255,255,0.8)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="text-center mb-4">
          <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
            style={{
              width: "85px",
              height: "85px",
              fontSize: "38px",
            }}
          >
            <i className="bi bi-person-fill"></i>
          </div>

          <h3 className="text-primary fw-bold">My Profile</h3>
          <p className="text-secondary mb-0">
            Manage your account details and password
          </p>
        </div>

        <div className="mb-4">
          <h5 className="text-primary fw-semibold mb-3">
            <i className="bi bi-person-circle me-2"></i>
            Account Details
          </h5>

          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">
              Full Name
            </label>
            <input
              type="text"
              className="form-control"
              value={user.name || ""}
              readOnly
              style={inputStyle}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold text-dark">
              Email Address
            </label>
            <input
              type="email"
              className="form-control"
              value={user.email || ""}
              readOnly
              style={inputStyle}
            />
          </div>
        </div>

        <hr />

        <div className="mt-4">
          <h5 className="text-primary fw-semibold mb-3">
            <i className="bi bi-shield-lock me-2"></i>
            Change Password
          </h5>

          <form onSubmit={handlePasswordChange}>
            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">
                Current Password
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                style={inputStyle}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold text-dark">
                New Password
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={inputStyle}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold text-dark">
                Confirm New Password
              </label>
              <input
                type="password"
                className="form-control"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={inputStyle}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 fw-semibold"
              disabled={updating}
            >
              {updating ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Updating...
                </>
              ) : (
                <>
                  <i className="bi bi-lock-fill me-2"></i>
                  Update Password
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
