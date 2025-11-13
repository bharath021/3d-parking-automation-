import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const ChangePassword = () => {
  const navigate = useNavigate();

  const [input, setInput] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      input.oldPassword === "" ||
      input.newPassword === "" ||
      input.confirmPassword === ""
    ) {
      alert("Please fill all fields");
      return;
    }

    if (input.newPassword !== input.confirmPassword) {
      alert("New password and confirm password do not match!");
      return;
    }
        toast.success("Password changed successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
        setTimeout(() => {
      navigate("/");
    }, 1600);
  };

  const handleInput = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="px-4 md:px-8 lg:px-12 py-6 bg-gray-100 min-h-screen text-gray-800">
      <h2 className="text-xl font-bold mb-4">Change Password</h2>
      <div className="bg-gray-200 p-3 rounded-lg shadow-inner">
        <form onSubmit={handleSubmit}>
          {/* Old Password */}
          <div className="relative mb-4">
            <label htmlFor="oldPassword" className="block mb-1 font-semibold">
              Old Password:
            </label>
            <input
              type={showOldPassword ? "text" : "password"}
              name="oldPassword"
              placeholder="Enter old password"
              value={input.oldPassword}
              onChange={handleInput}
              className=" rounded px-3 py-3 w-full focus:outline-red-500"
            />
            <button
              type="button"
              onClick={() => setShowOldPassword((prev) => !prev)}
              className="absolute right-3 top-8 text-lg"
            >
              {showOldPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {/* New Password */}
          <div className="relative mb-4">
            <label htmlFor="newPassword" className="block mb-1 font-semibold">
              New Password:
            </label>
            <input
              type={showNewPassword ? "text" : "password"}
              name="newPassword"
              placeholder="Enter new password"
              value={input.newPassword}
              onChange={handleInput}
              className="border  rounded px-3 py-3 w-full focus:outline-red-500"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword((prev) => !prev)}
              className="absolute right-3 top-8 text-lg"
            >
              {showNewPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Confirm New Password */}
          <div className="relative mb-6">
            <label
              htmlFor="confirmPassword"
              className="block mb-1 font-semibold"
            >
              Confirm New Password:
            </label>
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm new password"
              value={input.confirmPassword}
              onChange={handleInput}
              className=" rounded px-3 py-3 w-full focus:outline-red-500"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-8 text-lg"
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </button>
          </div>

          {/* Buttons */}
          <div className="w-full mt-6 flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              className="flex-1 bg-gray-300 hover:bg-gray-400 text-black font-bold py-3 rounded-lg"
              onClick={() => navigate("/")}
            >
              ← Back
            </button>
            <button
              type="submit"
              className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg"
            >
              Confirm →
            </button>
          </div>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ChangePassword;
