import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">🐾 PetAdopt</Link>
      </div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/browse" className={({ isActive }) => isActive ? "active" : ""}>
            Browse Pets
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
            About
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
            Contact
          </NavLink>
        </li>
        {/* Admin links hidden from normal users */}
        {/* <li>
          <NavLink to="/admin/login" className={({ isActive }) => isActive ? "active" : ""}>
            Admin
          </NavLink>
        </li> */}
      </ul>
    </nav>
  );
}
