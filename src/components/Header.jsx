// src/components/Header.jsx
import React from 'react';
import './header.css';

export default function Header(){
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo"> 
          <div className="logo-mark">KEMS</div>
          <div className="logo-text">African Foods & More</div>
        </div>

        <nav className="main-nav">
          <ul>
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </nav>

        <div className="header-actions">
          <input className="search" placeholder="Search products..." aria-label="Search products" />
          <button className="icon">🛒</button>
          <button className="icon">👤</button>
        </div>
      </div>
    </header>
  );
}
