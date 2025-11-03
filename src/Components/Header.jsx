import React from 'react'

import { Link, useNavigate } from "react-router-dom";

const Header = () => {

      const navigate = useNavigate();

    const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  alert("Logged out!");
  navigate("/login");
};
  return (
    <div>
        <nav>
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/login">Login</Link>
                </li>
                <li>
                    <Link to="/signup">Signup</Link>
                </li>

                  <button
          type="submit" onClick={handleLogout}
          className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
        >
          Logout
        </button>
            </ul>
        </nav>
    </div>
  )
}

export default Header