// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AxiosInstance from "../Api/AxiosInstance";
import InputField from "../Components/InputField";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const generateFakeToken = () => {
    return (
      "fake-jwt-token-" +
      Math.random().toString(36).substring(2) +
      Date.now().toString(36)
    );
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and Password are required!");
      return;
    }

    try {
      // If backend exists, use this:
      // const response = await AxiosInstance.post("/auth/login", { email, password });
      // const { token, user } = response.data;

      // ✅ Temporary (no backend): Fake token + user
      const token = generateFakeToken();
      const user = { name: "Demo User", email };

      // ✅ Store in localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert("Login Successful ✅ Token & user stored!");

      navigate("/dashboard");
    } catch (err) {
      setError("Server error or invalid credentials ❌");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm"
      >
        <h2 className="text-2xl font-semibold text-center mb-4 text-blue-700">
          Grievance Grabber Login
        </h2>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <InputField
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />

        <InputField
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
