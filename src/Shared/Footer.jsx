import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="MainFooterCard">

      {/* ===== LEFT : Logo + Description ===== */}
      <div className="LeftD">
        <h3 className="logo-text">HealthHive</h3>

        <p className="para">
          HealthHive helps you find trusted doctors, book appointments
          instantly, and manage your healthcare easily — all in one place.
        </p>
      </div>


      {/* ===== MIDDLE : Company Links ===== */}
      <div className="MidDiv">
        <h3>COMPANY</h3>

        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact Us</Link>
        
      </div>


      {/* ===== RIGHT : Contact Info ===== */}
      <div className="RightDiv">
        <h3>GET IN TOUCH</h3>

        <p>📞 +91 78854 98987</p>
        <p>✉️ support@healthhive.com</p>
      </div>


      {/* ===== Bottom Copyright ===== */}
      <div className="bottomfooter">
        <p>© 2026 HealthHive — All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;
