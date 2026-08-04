import React from "react";

import "../styles/Product.css";

const Product = ({
  product,

  toggleWishlist,
  isInWishlist,

  addToCart,
  increaseQuantity,
  decreaseQuantity,
  getCartQuantity,
}) => {

  const wishlistActive =
    isInWishlist(product.id);

  const quantity =
    getCartQuantity(product.id);


  return (

    <div className="product-card">


      {/* WISHLIST */}

      <button
        className={`wishlist-btn ${
          wishlistActive
            ? "wishlist-active"
            : ""
        }`}
        onClick={() =>
          toggleWishlist(product)
        }
      >

        {wishlistActive
          ? "♥"
          : "♡"}

      </button>


      {/* IMAGE */}

      <div className="product-image">

        <img
          src={product.image}
          alt={product.title}
        />

      </div>


      {/* INFO */}

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>


        <h3 title={product.title}>
          {product.title}
        </h3>


        {/* RATING */}

        <div className="rating">

          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>

          <span className="empty-star">
            ★
          </span>

          <small>
            ({product.rating?.count || 0})
          </small>

        </div>


        {/* PRICE */}

        <div className="product-bottom">

          <strong>
            ₹
            {(
              product.price * 85
            ).toLocaleString("en-IN")}
          </strong>


          {/* CART */}

          {quantity === 0 ? (

            <button
              className="add-cart"
              onClick={() =>
                addToCart(product)
              }
            >
              + Add
            </button>

          ) : (

            <div className="quantity-control">

              <button
                onClick={() =>
                  decreaseQuantity(
                    product.id
                  )
                }
              >
                −
              </button>

              <span>
                {quantity}
              </span>

              <button
                onClick={() =>
                  increaseQuantity(
                    product.id
                  )
                }
              >
                +
              </button>

            </div>

          )}

        </div>

      </div>

    </div>

  );

};

export default Product;