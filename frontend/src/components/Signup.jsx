import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    address: "",
    age: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("❌ Passwords do not match.");
      return;
    }

    if (formData.password.length < 6) {
      setMessage("❌ Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const { confirmPassword, ...payload } = formData; // Exclude confirmPassword from payload
      const response = await axios.post("/api/auth/signup", payload, {
        headers: { "Content-Type": "application/json" },
      });

      const { token, name, user } = response.data;

      if (token) {
        const userInfo = { token, name, user, profilePicture: user.profilePicture };
        localStorage.setItem("userInfo", JSON.stringify(userInfo));
        setMessage("✅ Signup successful! Redirecting to dashboard...");
        setTimeout(() => navigate("/dashboard"), 2000);
      } else {
        setMessage("❌ Signup failed. Please try again.");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      setMessage(error.response?.data?.message || "❌ Signup failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.firstName}
          required
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.lastName}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.email}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.password}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.confirmPassword}
          required
        />

        <select
          name="gender"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.gender}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input
          type="text"
          name="address"
          placeholder="Address"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.address}
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          className="w-full px-4 py-2 border rounded"
          onChange={handleChange}
          value={formData.age}
          min="0"
          max="120"
        />
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded text-white ${loading ? "bg-gray-500" : "bg-green-600 hover:bg-green-700"}`}
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>
      </form>
      {message && <p className="mt-4 text-center text-red-500">{message}</p>}
    </div>
  );
};

export default Signup;
