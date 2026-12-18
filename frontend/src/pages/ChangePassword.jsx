// ChangePassword.jsx
import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/authContext";
import Navbar from "../Components/Navbar";
import AdminSidebar from "../Components/AdminSidebar";
import { Link } from "react-router-dom";

const ChangePassword = () => {
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!oldPass || !newPass || !confirmPass) {
      setMessage("⚠️ All fields are required.");
      return;
    }

    if (newPass !== confirmPass) {
      setMessage("❌ New password and Confirm password do not match.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        "http://localhost:5000/api/auth/change-password",
        { oldPassword: oldPass, newPassword: newPass },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.success) {
        setMessage("✅ Password changed successfully!");
        setOldPass("");
        setNewPass("");
        setConfirmPass("");
      }
    } catch (error) {
      console.error("Error changing password:", error);
      setMessage(error.response?.data?.error || "Failed to change password.");
    }
  };

  const handleReset = () => {
    setOldPass("");
    setNewPass("");
    setConfirmPass("");
    setMessage("");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Page Content (Centered Form) */}
        <div className="flex flex-1 justify-center items-center p-6">
          <div className="bg-white shadow-md rounded-xl w-full max-w-lg p-8">
            {/* Breadcrumb */}
            <nav className="bg-purple-100 px-4 py-2 rounded-md mb-4">
              <ol className="flex text-sm font-semibold text-indigo-900">
                <li>
  <Link to="/admin-dashboard" className="hover:text-indigo-500">
    Home
  </Link>
</li>
                <li className="mx-2">›</li>
                <li className="text-indigo-700">Change Password</li>
              </ol>
            </nav>

            {/* Title */}
            <h2 className="text-2xl font-bold text-teal-500 mb-4">
              Change Password
            </h2>
            <hr className="mb-6 border-gray-300" />

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Old Password */}
              <div>
                <label className="block font-semibold mb-1">Old Password</label>
                <div className="flex items-center border rounded-lg px-3">
                  <i className="fa fa-pencil text-gray-500 mr-2"></i>
                  <input
                    type="password"
                    name="oldpass"
                    placeholder="Old Password"
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    className="w-full p-2 focus:outline-none"
                  />
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block font-semibold mb-1">New Password</label>
                <div className="flex items-center border rounded-lg px-3">
                  <i className="fa fa-pencil text-gray-500 mr-2"></i>
                  <input
                    type="password"
                    name="npassword"
                    placeholder="New Password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full p-2 focus:outline-none"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block font-semibold mb-1">
                  Confirm Password
                </label>
                <div className="flex items-center border rounded-lg px-3">
                  <i className="fa fa-pencil text-gray-500 mr-2"></i>
                  <input
                    type="password"
                    name="cpassword"
                    placeholder="Confirm Password"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full p-2 focus:outline-none"
                  />
                </div>
              </div>

              {/* Message */}
              {message && (
                <h4 className="text-yellow-500 font-semibold">{message}</h4>
              )}

              {/* Buttons */}
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="bg-indigo-800 text-white px-4 py-2 rounded-lg hover:bg-teal-500 transition-all"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-teal-500 hover:text-white transition-all"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePassword;
