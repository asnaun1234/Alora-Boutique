
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function confirmOrder() {
    const confirm = window.confirm(
      "Are you sure you want to place this order?"
    );

    if (confirm) {
      dispatch(clearCart());
      setOrderPlaced(true);
    }
  }

  if (orderPlaced) {
    return (
      <div className="order-success">
        <h1>🎉 Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with Alora Boutique.
        </p>

        <p>Your order has been confirmed.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Your cart is empty!</h2>
          <p>Add some beautiful outfits to your cart.</p>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-details">
                  <h3>{item.name}</h3>

                  <p>Price: ₹{item.price}</p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.id))
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.id))
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>
                    Subtotal: ₹{item.price * item.quantity}
                  </p>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Total: ₹{totalAmount}</h2>

            <button
              className="confirm-btn"
              onClick={confirmOrder}
            >
              Confirm Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
