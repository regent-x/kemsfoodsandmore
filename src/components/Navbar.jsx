import React from "react";
import "./navbar.css";
import { ShoppingCart, Search, User } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">Kems African Foods</div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/shop">Shop</a></li>
        <li><a href="/about">About</a></li>
      </ul>

      <div className="nav-icons">
        <Search className="icon" />
        <ShoppingCart className="icon" />
        <User className="icon" />
      </div>
    </nav>
  );
}
