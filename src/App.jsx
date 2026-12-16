
import CategoryPage from "./pages/CategoryPage";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Collection from "./pages/Collection";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

import { setCart } from "./features/cart/cartSlice";

function App() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("aloraUser"));
    } catch {
      return null;
    }
  });

  function getCartKey(user) {
    return user?.email
      ? `aloraCart_${user.email}`
      : "aloraCart_guest";
  }

  useEffect(() => {
    const savedCart = localStorage.getItem(
      getCartKey(currentUser)
    );

    try {
      dispatch(setCart(JSON.parse(savedCart || "[]")));
    } catch {
      dispatch(setCart([]));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      getCartKey(currentUser),
      JSON.stringify(cartItems)
    );
  }, [cartItems, currentUser]);

  function handleLoginSuccess(user) {
    const savedCart = localStorage.getItem(
      getCartKey(user)
    );

    try {
      dispatch(setCart(JSON.parse(savedCart || "[]")));
    } catch {
      dispatch(setCart([]));
    }

    setCurrentUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("aloraUser");

    setCurrentUser(null);
    dispatch(setCart([]));
  }

  return (
    <>
      <Navbar
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/collection" element={<Collection />} />
        <Route
  path="/collection/:category"
  element={<CategoryPage />}
/>

        <Route path="/cart" element={<Cart />} />

        <Route
          path="/login"
          element={
            <Login onLoginSuccess={handleLoginSuccess} />
          }
        />
      </Routes>
      

      <Footer />
    </>
  );
}

export default App;
