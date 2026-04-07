import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo-wrap">
        <span className="logo-icon" aria-hidden="true">
          🌾
        </span>
        <h1 className="logo-text">KrishiMitra</h1>
      </div>

      <nav className="nav-links">
        <NavLink to="/" className="nav-btn">
          Home
        </NavLink>
        <NavLink to="/schemes" className="nav-btn">
          Schemes
        </NavLink>
        <NavLink to="/login" className="nav-btn nav-login">
          Login
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
