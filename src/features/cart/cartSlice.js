
import { createSlice } from "@reduxjs/toolkit";

function loadCart() {
  try {
    const user = JSON.parse(localStorage.getItem("aloraUser"));
    const key = user?.email
      ? `aloraCart_${user.email}`
      : "aloraCart_guest";

    const savedCart = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    return Array.isArray(savedCart) ? savedCart : [];
  } catch {
    return [];
  }
}

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: loadCart(),
  },

  reducers: {
    addToCart: (state, action) => {
      const product = state.items.find(
        (item) => item.id === action.payload.id
      );

      if (product) {
        product.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const product = state.items.find(
        (item) => item.id === action.payload
      );

      if (product) {
        product.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const product = state.items.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
    },

    setCart: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  setCart,
} = cartSlice.actions;

export default cartSlice.reducer;
