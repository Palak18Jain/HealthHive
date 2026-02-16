import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./NavBar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  /* =========================
     Toggle mobile menu
  ========================= */
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  /* =========================
     Check login status
  ========================= */
  useEffect(() => {
    const status = localStorage.getItem("isLoggedIn");
    setIsLoggedIn(status === "true");
  }, []);

  /* =========================
     Close dropdown on outside click
  ========================= */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* =========================
     Logout
  ========================= */
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsLoggedIn(false);
    setDropdownOpen(false);
    navigate("/");
  };

  /* =========================
     Navigate helper (cleaner)
  ========================= */
  const goTo = (path) => {
    navigate(path);
    setDropdownOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* ===== Logo ===== */}
      <div className="logo" onClick={() => goTo("/")}>
        HealthHive
      </div>

      {/* ===== Nav Links ===== */}
      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/doctors" onClick={() => setMenuOpen(false)}>All Doctors</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About Us</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
      </ul>

      {/* ===== Right Section ===== */}
      <div className="right-section">

        {isLoggedIn ? (
          <div className="profile-wrapper" ref={dropdownRef}>

            {/* Profile Icon */}
            <div
              className="profile-icon"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              👤
            </div>

            {/* ===== Dropdown ===== */}
            {dropdownOpen && (
              <div className="dropdown-menu">

                <button onClick={() => goTo("/profile")}>
                  Profile
                </button>

                <button onClick={() => goTo("/myappoinment")}>
                  My Appointment
                </button>

                <button onClick={handleLogout}>
                  Logout
                </button>

              </div>
            )}
          </div>
        ) : (
          <button
            className="signup-btn"
            onClick={() => goTo("/signup")}
          >
            Create Account
          </button>
        )}

        {/* ===== Hamburger ===== */}
        <div className="hamburger" onClick={toggleMenu}>
          ☰
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
