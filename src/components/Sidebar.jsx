import React from "react";

import "../styles/Sidebar.css";

const Sidebar = ({
  sidebarOpen,
  toggleSidebar,
  selectedCategory,
  handleCategoryChange,
  handleHome,
  handleWishlist,
  handleCart,
  wishlistCount,
  cartCount,
}) => {

  return (

    <>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={toggleSidebar}
        ></div>
      )}


      <aside
        className={`sidebar ${
          sidebarOpen
            ? "sidebar-open"
            : ""
        }`}
      >

        <div className="sidebar-header">

          <h2>
            Categories
          </h2>

          <button
            className="close-sidebar"
            onClick={toggleSidebar}
          >
            ×
          </button>

        </div>


        <nav>


          <button
            className={
              selectedCategory === "home"
                ? "sidebar-active"
                : ""
            }
            onClick={handleHome}
          >
            <span>🏠</span>
            <span>Home</span>
          </button>


          <button
            className={
              selectedCategory === "all"
                ? "sidebar-active"
                : ""
            }
            onClick={() =>
              handleCategoryChange("all")
            }
          >
            <span>🛍️</span>
            <span>All Products</span>
          </button>


          <button
            className={
              selectedCategory ===
              "men's clothing"
                ? "sidebar-active"
                : ""
            }
            onClick={() =>
              handleCategoryChange(
                "men's clothing"
              )
            }
          >
            <span>👨</span>
            <span>Men</span>
          </button>


          <button
            className={
              selectedCategory ===
              "women's clothing"
                ? "sidebar-active"
                : ""
            }
            onClick={() =>
              handleCategoryChange(
                "women's clothing"
              )
            }
          >
            <span>👩</span>
            <span>Women</span>
          </button>


          <button
            className={
              selectedCategory ===
              "jewelery"
                ? "sidebar-active"
                : ""
            }
            onClick={() =>
              handleCategoryChange(
                "jewelery"
              )
            }
          >
            <span>💎</span>
            <span>Jewellery</span>
          </button>


          <button
            className={
              selectedCategory ===
              "electronics"
                ? "sidebar-active"
                : ""
            }
            onClick={() =>
              handleCategoryChange(
                "electronics"
              )
            }
          >
            <span>📱</span>
            <span>Electronics</span>
          </button>


          <div className="sidebar-divider"></div>


          {/* WISHLIST */}

          <button
            className={
              selectedCategory === "wishlist"
                ? "sidebar-active"
                : ""
            }
            onClick={handleWishlist}
          >

            <span className="sidebar-heart">
              ♥
            </span>

            <span>
              Wishlist
            </span>

            {wishlistCount > 0 && (
              <span className="sidebar-wishlist-count">
                {wishlistCount}
              </span>
            )}

          </button>


          {/* CART */}

          <button
            className={
              selectedCategory === "cart"
                ? "sidebar-active"
                : ""
            }
            onClick={handleCart}
          >

            <span>
              🛒
            </span>

            <span>
              Cart
            </span>

            {cartCount > 0 && (
              <span className="sidebar-cart-count">
                {cartCount}
              </span>
            )}

          </button>


        </nav>

      </aside>

    </>

  );

};

export default Sidebar;