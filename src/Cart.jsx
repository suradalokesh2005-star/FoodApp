import React from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity
} from "./CartSlice";

import "./Cart.css";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Cart() {

  const cartItems = useSelector(
    (globalState) => globalState.cart
  );

  const dispatch = useDispatch();

  // Calculate total quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate grand total
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Remove Product - BiteIn Red Notification
  const handleRemove = (item) => {

    dispatch(removeFromCart(item.id));

    toast.error(
      `${item.name} removed from cart!`,
      {
        position: "top-right",
        autoClose: 2000,
        theme: "colored"
      }
    );

  };

  // Increase Quantity
  const handleIncrease = (item) => {

    dispatch(increaseQuantity(item.id));

    toast.success(
      `${item.name} quantity increased!`,
      {
        position: "top-right",
        autoClose: 1500
      }
    );

  };

  // Decrease Quantity
  const handleDecrease = (item) => {

    if (item.quantity > 1) {

      dispatch(decreaseQuantity(item.id));

      toast.info(
        `${item.name} quantity decreased!`,
        {
          position: "top-right",
          autoClose: 1500
        }
      );

    }

  };

  return (

    <div className="cart-container">

      {/* React Toastify Container */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />

      {/* Cart Header */}
      <div className="cart-header">

        <h1>🛒 My Shopping Cart</h1>

        <p>Fresh food, delicious choices!</p>

      </div>


      {cartItems.length === 0 ? (

        /* Empty Cart */
        <div className="empty-cart">

          <div className="empty-cart-icon">
            🛍️
          </div>

          <h2>Your Cart is Empty!</h2>

          <p>
            You haven't added any delicious food yet.
          </p>

        </div>

      ) : (

        <div className="cart-content">

          {/* Cart Products */}
          <div className="cart-products">

            <h2>
              Your Items ({totalItems})
            </h2>

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                {/* Product Image */}
                <div className="cart-image">

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                </div>


                {/* Product Details */}
                <div className="cart-details">

                  <h3>{item.name}</h3>

                  <p className="cart-price">
                    ₹{item.price} / item
                  </p>


                  {/* Quantity Controls */}
                  <div className="quantity-controls">

                    <button
                      onClick={() => handleDecrease(item)}
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => handleIncrease(item)}
                    >
                      +
                    </button>

                  </div>

                </div>


                {/* Item Total and Remove */}
                <div className="cart-actions">

                  <h3>
                    ₹{item.price * item.quantity}
                  </h3>

                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item)}
                  >
                    🗑 Remove
                  </button>

                </div>

              </div>

            ))}

          </div>


          {/* Order Summary */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">

              <span>Total Products</span>

              <span>{cartItems.length}</span>

            </div>


            <div className="summary-row">

              <span>Total Quantity</span>

              <span>{totalItems}</span>

            </div>


            <div className="summary-row">

              <span>Delivery Charges</span>

              <span className="free-delivery">
                FREE
              </span>

            </div>


            <hr />


            <div className="summary-row grand-total">

              <span>Grand Total</span>

              <span>₹{grandTotal}</span>

            </div>


            <button
              className="checkout-btn"
              onClick={() =>
                toast.info("Checkout functionality coming soon!")
              }
            >
              Proceed to Checkout →
            </button>


            <p className="secure-message">
              🔒 Your shopping experience matters to us.
            </p>

          </div>

        </div>

      )}

    </div>

  );

}

export default Cart;