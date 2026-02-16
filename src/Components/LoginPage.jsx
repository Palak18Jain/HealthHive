import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateAccount.css";


function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  /* ===== handle input change ===== */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ===== login submit ===== */
  const handleLogin = (e) => {
    e.preventDefault();

    // simple fake login (you can connect backend later)
    localStorage.setItem("isLoggedIn", "true");

    navigate("/"); // go home after login
  };

  return (
    <>
  
    <div className="signup-wrapper">
      <div className="box1">
        <h2>Login Page</h2>
        <p className="subtitle">Please login to book appointment</p>

        <form onSubmit={handleLogin}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="signup-btn">
            Login
          </button>
        </form>

        <p className="login-text">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")}>Create one</span>
        </p>
      </div>
    </div>
    </>
  );
}

export default LoginPage;
