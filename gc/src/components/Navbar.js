import { useNavigate } from "react-router-dom";
import React from "react";
import "./Navbar.css";
import Logo from "../assets/logo.png";
import Gallery from "../pages/Gallery";

function Navbar() {

  const navigate = useNavigate();
  return (
    <nav className="navbar">

      {/* LEFT LOGO */}
      <div className="logo">
        <img src={Logo} alt="Greetings Island Logo" className="logo-image"   height="35" width="170" />
      </div>

      {/* CENTER MENU */}
      <ul className="menu">

        <li className="menu-item">
          Wedding
          <div className="dropdown">
            <p onClick={() => navigate("/Gallery")}>Wedding Invitations</p>
            <p >Wedding Cards</p>
            <p >Save the Date</p>
          </div>
        </li>

        <li className="menu-item">
          Birthday
          <div className="dropdown">
            <p>Kids Birthday</p>
            <p>Adult Party</p>
            <p>Theme Parties</p>
          </div>
        </li>
        <li className="menu-item">
         Parties
          <div className="dropdown">
            <p>Kids Birthday</p>
            <p>Adult Party</p>
            <p>Theme Parties</p>
          </div>
        </li>

        <li className="menu-item">
          Greeting Cards
          <div className="dropdown">
            <p>Thank You</p>
            <p>Anniversary</p>
            <p>Love Cards</p>
          </div>
        </li>

        <li className="menu-item">
          Trending
          <div className="dropdown">
            <p>New Designs</p>
            <p>Popular Cards</p>
            <p>Seasonal</p>
          </div>
        </li>

        {/* SEARCH */}
        <li className="search">🔍</li>

      </ul>

      {/* RIGHT BUTTONS */}
      <div className="auth-buttons">

        <button className="login-btn">Login</button>

        <button className="premium-btn"onClick={() => navigate("/PremiumPage")}>Go Premium</button>
        <button className="premium-btn" onClick={() => navigate("/admin")}>
          Admin panel
        </button>

      </div>

    </nav>
  );
}

export default Navbar;