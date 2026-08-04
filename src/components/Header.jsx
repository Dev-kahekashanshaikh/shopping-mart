import React from "react";
import logo from "../assets/logo.png"
import "../styles/Header.css";

const Header = ({
  search,
  setSearch,
  toggleSidebar,
  handleHome,
  handleWishlist,
  handleCart,
  wishlistCount,
  cartCount,
}) => {

  return (

    <header className="header">

      <div className="header-top">


        {/* LEFT */}

        <div className="header-left">

          <button
            className="menu-btn"
            onClick={toggleSidebar}
          >
            ☰
          </button>


          <div
            className="logo"
            onClick={handleHome}
          >
          <img src={logo} 
            alt="ShoppingMart"
          />

            {/* <span>Shopping</span>Mart */}
          </div>

        </div>


        {/* SEARCH */}

        <div className="search-container">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <button className="search-btn">
            🔍
          </button>

        </div>


        {/* ACTIONS */}

        <div className="header-actions">


          {/* WISHLIST */}

          <button
            className="header-wishlist"
            onClick={handleWishlist}
          >

            <span className="header-heart">
              ♥
            </span>

            {wishlistCount > 0 && (
              <span className="wishlist-count">
                {wishlistCount}
              </span>
            )}

          </button>


          {/* CART */}

          <button
            className="header-cart"
            onClick={handleCart}
          >

            🛒

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}

          </button>


          {/* PROFILE */}

          <div className="profile">
            👤
          </div>

        </div>

      </div>

    </header>

  );

};

export default Header;