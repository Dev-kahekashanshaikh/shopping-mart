import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">

          <h2>
            <span>Shopping</span>Mart
          </h2>

          <p>
            Your one-stop destination for
            quality products and great prices.
          </p>

        </div>

        <div className="footer-links">

          <div>
            <h3>Shop</h3>
            <a href="/">All Products</a>
            <a href="/">Men</a>
            <a href="/">Women</a>
            <a href="/">Electronics</a>
          </div>

          <div>
            <h3>Help</h3>
            <a href="/">Contact Us</a>
            <a href="/">Shipping</a>
            <a href="/">Returns</a>
            <a href="/">FAQs</a>
          </div>

          <div>
            <h3>Follow Us</h3>
            <a href="/">Instagram</a>
            <a href="/">Facebook</a>
            <a href="/">Twitter</a>
          </div>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 ShoppingMart. All rights reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;