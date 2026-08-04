import React, { useState } from "react";

import "../styles/Cart.css";

const Cart = ({
  cart,
  increaseQuantity,
  decreaseQuantity,
  cartTotal,
}) => {

  const [paymentMethod, setPaymentMethod] =
    useState("online");


  const formatPrice = (price) => {

    return `₹${price.toLocaleString(
      "en-IN",
      {
        maximumFractionDigits: 0,
      }
    )}`;

  };


  return (

    <section className="cart-page">


      <div className="cart-title">

        <div>

          <p>
            ShoppingMart
          </p>

          <h1>
            My Cart
          </h1>

        </div>

        <span>
          {cart.reduce(
            (total, item) =>
              total + item.quantity,
            0
          )}{" "}
          Items
        </span>

      </div>


      {cart.length === 0 ? (

        <div className="empty-cart">

          <div className="empty-cart-icon">
            🛒
          </div>

          <h2>
            Your cart is empty
          </h2>

          <p>
            Add some products to your cart
            to continue shopping.
          </p>

        </div>

      ) : (

        <div className="cart-layout">


          {/* LEFT */}

          <div className="cart-products">


            {cart.map((item) => {

              const priceInRupees =
                item.price * 85;

              const itemTotal =
                priceInRupees *
                item.quantity;


              return (

                <div
                  className="cart-item"
                  key={item.id}
                >


                  {/* IMAGE */}

                  <div className="cart-item-image">

                    <img
                      src={item.image}
                      alt={item.title}
                    />

                  </div>


                  {/* DETAILS */}

                  <div className="cart-item-details">

                    <p>
                      {item.category}
                    </p>

                    <h3>
                      {item.title}
                    </h3>

                    <strong>
                      {formatPrice(
                        priceInRupees
                      )}
                    </strong>

                  </div>


                  {/* QUANTITY */}

                  <div className="cart-quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(
                          item.id
                        )
                      }
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increaseQuantity(
                          item.id
                        )
                      }
                    >
                      +
                    </button>

                  </div>


                  {/* TOTAL */}

                  <div className="cart-item-total">

                    <strong>
                      {formatPrice(
                        itemTotal
                      )}
                    </strong>

                  </div>

                </div>

              );

            })}


            {/* SUBTOTAL */}

            <div className="cart-subtotal">

              <span>
                Subtotal
              </span>

              <strong>
                {formatPrice(cartTotal)}
              </strong>

            </div>

          </div>


          {/* RIGHT - ORDER SUMMARY */}

          <div className="order-summary">

            <h2>
              Order Summary
            </h2>


            <div className="summary-row">

              <span>
                Products
              </span>

              <span>
                {formatPrice(cartTotal)}
              </span>

            </div>


            <div className="summary-row">

              <span>
                Delivery
              </span>

              <span className="free">
                FREE
              </span>

            </div>


            <div className="summary-line"></div>


            <div className="summary-total">

              <span>
                Total Amount
              </span>

              <strong>
                {formatPrice(cartTotal)}
              </strong>

            </div>


            {/* PAYMENT */}

            <div className="payment-section">

              <h3>
                Payment Method
              </h3>


              <label
                className={
                  paymentMethod ===
                  "online"
                    ? "payment-option selected"
                    : "payment-option"
                }
              >

                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={
                    paymentMethod ===
                    "online"
                  }
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value
                    )
                  }
                />

                <div>
                  <strong>
                    Pay Online
                  </strong>

                  <small>
                    UPI / Card / Net Banking
                  </small>
                </div>

              </label>


              <label
                className={
                  paymentMethod ===
                  "cod"
                    ? "payment-option selected"
                    : "payment-option"
                }
              >

                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={
                    paymentMethod ===
                    "cod"
                  }
                  onChange={(e) =>
                    setPaymentMethod(
                      e.target.value
                    )
                  }
                />

                <div>

                  <strong>
                    Cash on Delivery
                  </strong>

                  <small>
                    Pay when your order arrives
                  </small>

                </div>

              </label>

            </div>


            {/* PLACE ORDER */}

            <button
              className="place-order-btn"
              onClick={() =>
                alert(
                  `Order placed using ${
                    paymentMethod ===
                    "online"
                      ? "Online Payment"
                      : "Cash on Delivery"
                  }`
                )
              }
            >
              Place Order
            </button>

          </div>

        </div>

      )}

    </section>

  );

};

export default Cart;