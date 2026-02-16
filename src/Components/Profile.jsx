import React from "react";
import "./Profile.css";
import Navbar from "../Shared/NavBar";

function Profile() {
  return (
    <>
    <Navbar/>
    <div className="profile-wrapper">

      {/* ===== TOP SECTION ===== */}
      <div className="tp">
        <img
          className="profile-img"
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="profile"
        />

        <div className="avatar-placeholder">
          👤
        </div>
      </div>

      <h2 className="name">Edward Vincent</h2>

      <hr />

      {/* ===== CONTACT INFO ===== */}
      <div className="section">
        <p className="section-title">CONTACT INFORMATION</p>

        <div className="row">
          <span>Email id:</span>
          <a href="/">richardjameswap@gmail.com</a>
        </div>

        <div className="row">
          <span>Phone:</span>
          <a href="/">+1 123 456 7890</a>
        </div>

        <div className="row">
          <span>Address:</span>
          <p>57th Cross, Richmond Circle, Church Road, London</p>
        </div>
      </div>

      {/* ===== BASIC INFO ===== */}
      <div className="section">
        <p className="section-title">BASIC INFORMATION</p>

        <div className="row">
          <span>Gender:</span>
          <p>Male</p>
        </div>

        <div className="row">
          <span>Birthday:</span>
          <p>20 July, 2024</p>
        </div>
      </div>

      {/* ===== BUTTONS ===== */}
      <div className="btns">
        <button className="edit">Edit</button>
        <button className="save">Save information</button>
      </div>

    </div>
    </>
  );
}

export default Profile;
