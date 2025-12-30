import React from "react";

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-emoji">🍽️</span>
          <h1>Food World</h1>
        </div>
        <nav className="nav-menu">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#cart">Cart</a>
        </nav>
      </div>
    </header>
  );
}
