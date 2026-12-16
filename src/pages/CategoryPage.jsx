
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useParams, Link } from "react-router-dom";

import products from "../data/products";
import { addToCart } from "../features/cart/cartSlice";

function CategoryPage() {
  const { category } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const categoryName = category
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const categoryProducts = products.filter(
    (product) => product.category === categoryName
  );

  function handleAddToCart(product) {
    dispatch(addToCart(product));
    setMessage(product.name + " added to cart!");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }

  function handleBuyNow(product) {
    dispatch(addToCart(product));
    navigate("/cart");
  }

  return (
    <div className="collection-page">
      <Link to="/collection" className="back-link">
        ← All Collections
      </Link>

      <h1>{categoryName} Collection</h1>

      {message && (
        <p className="success-message">{message}</p>
      )}

      {categoryProducts.length === 0 ? (
        <p>No products available in this collection.</p>
      ) : (
        <div className="product-grid">
          {categoryProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />

              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.category}</p>
                <h4>₹{product.price}</h4>

                <button
                  className="cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>

                <button
                  className="buy-btn"
                  onClick={() => handleBuyNow(product)}
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryPage;
