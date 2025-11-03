// src/pages/Dashboard.jsx
import React from "react";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Welcome, {user?.name || "User"} 👋</h1>
      <p className="mt-2 text-gray-600">This is your dashboard.</p>
    </div>
  );
};

export default Dashboard;
