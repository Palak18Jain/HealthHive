import React from 'react'
import "./CreateAccount.css"
import { useNavigate } from "react-router-dom";

function CreateAccount() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem("isLoggedIn", "true");

    navigate("/"); // go home after signup
  };

  return (
    <div className='signup-wrapper'>

      <div className='box1'>
        <h2>Create Account</h2>
        <p className='subtitle'>Please sign up to book appointment</p>

        <form onSubmit={handleLogin}>

          <label>Full Name</label>
          <input type='text' required />

          <label>Email</label>
          <input type='email' required />

          <label>Password</label>
          <input type='password' required />

          <button type="submit" className='signup-btn'>
            Create Account
          </button>

        </form>

        <p className='login-text'>
          Already have an account? 
          <span onClick={() => navigate("/login")}> Login here</span>
        </p>
      </div>

    </div>
  )
}

export default CreateAccount;
