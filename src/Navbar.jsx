import React from "react";
import "./App.css";
function Navbar() {
  return (
    <div className="navbar">
      <h1>React.js Navbar</h1>
      <div className="navlinks">
        <nav>
          <ul>
            <li>
              <a href="#">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Services</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Navbar;
