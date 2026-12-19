
import React from "react";
import "./Cart.css";

import { useDispatch, useSelector } from "react-redux";

import {
  clear,
  decrementQuantity,
  incrementQuantity,
  removeFromCart
} from "./CartSlice";

import "react-toastify/dist/ReactToastify.css";
import { toast, ToastContainer } from "react-toastify";

import { QRCode } from "react-qr-code";

function Cart() {

  const cartItems = useSelector(
    globalState => globalState.cart
  );

  const dispatch = useDispatch();

  // Increase quantity
  const handleIncrement = (item) => {
    dispatch(incrementQuantity(item));

    toast.success(`${item.name} quantity increased!`, {
      autoClose: 2000
    });
  };

  // Decrease quantity
  const handleDecrement = (item) => {

    dispatch(decrementQuantity(item));

    if (item.quantity === 1) {
      toast.error(`${item.name} removed from cart!`, {
        autoClose: 2000
      });
    } else {
      toast.info(`${item.name} quantity decreased!`, {
        autoClose: 2000
      });
    }
  };

  // Remove individual product
  const handleRemove = (item) => {
    dispatch(removeFromCart(item));

    toast.error(`${item.name} removed from cart!`, {
      autoClose: 2000
    });
  };

  // Clear entire cart
  const handleClearCart = () => {

    if (cartItems.length === 0) {
      toast.warning("Your cart is already empty!", {
        autoClose: 2000
      });

      return;
    }

    dispatch(clear());

    toast.warning("Your cart has been cleared!", {
      autoClose: 2000
    });
  };

  // Calculate grand total
  const grandTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (

    <div className="cart-container">

      {/* TOAST CONTAINER */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
      />

      <h1 className="cart-heading">
        🛒 Your Shopping Cart
      </h1>

      {cartItems.length === 0 ? (

        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Add some delicious products to your cart.</p>
        </div>

      ) : (

        <>

          {/* CART PRODUCTS */}
          <div className="cart-products">

            {cartItems.map((item) => (

              <div
                className="cart-card"
                key={item.id || item.name}
              >

                <div className="cart-product-info">

                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="cart-product-image"
                    />
                  )}

                  <div className="cart-product-details">

                    <h3>{item.name}</h3>

                    <p>
                      Price: ₹{item.price}
                    </p>

                    <p>
                      Subtotal: ₹{item.price * item.quantity}
                    </p>

                  </div>

                </div>

                {/* QUANTITY CONTROLS */}
                <div className="cart-quantity">

                  <button
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>

                </div>

                {/* REMOVE BUTTON */}
                <button
                  className="cart-remove-btn"
                  onClick={() => handleRemove(item)}
                >
                  🗑 Remove
                </button>

              </div>

            ))}

          </div>

          {/* ORDER SUMMARY */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <p>
              Total Products: {
                cartItems.reduce(
                  (total, item) => total + item.quantity,
                  0
                )
              }
            </p>

            <h3>
              Grand Total: ₹{grandTotal.toFixed(2)}
            </h3>

            <button
              className="clear-cart-btn"
              onClick={handleClearCart}
            >
              🗑 Clear Cart
            </button>

          </div>

          {/* PAYMENT SECTION */}
          <div className="payment-section">

            <h2>Scan & Pay</h2>

            <p>
              Scan this QR code to make your payment.
            </p>

            <QRCode
              value={`upi://pay?pa=7989475709@nyes&pn=LokeshStore&am=${grandTotal.toFixed(2)}&cu=INR`}
              size={180}
            />

            <h3>
              Pay ₹{grandTotal.toFixed(2)}
            </h3>

          </div>

        </>

      )}

    </div>

  );

}

export default Cart;
