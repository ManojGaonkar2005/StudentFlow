import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();

  // Close menu when clicking outside
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">StudyFlow</Link>
        <span className="tagline">Track. Learn. Grow.</span>
      </div>

      <div className="nav-right">
        {/* 3-dot menu */}
        <div className="menu-container" ref={menuRef}>
          <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>⋮</button>

          {menuOpen && (
            <div className="dropdown">
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/subjects">Subjects</Link>
              <Link to="/study-log">Study Log</Link>
              <Link to="/analytics">Analytics</Link>
              <Link to="/profile">Profile</Link>
              <Link to="/settings">Settings</Link>
            </div>
          )}
        </div>

        {/* Profile icon */}
        <Link to="/profile" className="profile-icon">MG</Link>
      </div>
    </header>
  );
}
