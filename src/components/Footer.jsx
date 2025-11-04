import React from "react";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container container">
        {/* Column 1 */}
        <div className="footer-col">
          <h3>Kems African Foods & More</h3>
          <p>
            Bringing the authentic taste of Africa closer to home. Shop our wide range
            of groceries, spices, and essentials.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="/faqs">FAQs</a></li>
            <li><a href="/returns">Returns & Refunds</a></li>
            <li><a href="/shipping">Shipping Info</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>📞 +1 (234) 567-8901</p>
          <p>📧 info@kemsfoods.com</p>
          <p>📍 Toronto, ON, Canada</p>

          <div className="footer-social">
            <a href="#" aria-label="Facebook" title="Facebook">
              <img src="/assets/icons/facebook.svg" alt="Facebook" />
            </a>
            <a href="#" aria-label="Instagram" title="Instagram">
              <img src="/assets/icons/instagram.svg" alt="Instagram" />
            </a>
            <a href="#" aria-label="WhatsApp" title="WhatsApp">
              <img src="/assets/icons/whatsapp.svg" alt="WhatsApp" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="payments">
          <img src="/assets/payments/visa.svg" alt="Visa" />
          <img src="/assets/payments/mastercard.svg" alt="Mastercard" />
          <img src="/assets/payments/paystack.svg" alt="Paystack" />
        </div>
        <p>© {new Date().getFullYear()} Kems African Foods & More. All rights reserved.</p>
      </div>
    </footer>
  );
}
