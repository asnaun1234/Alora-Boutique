
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar({ currentUser, onLogout }) {
  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <style>{`
        .navbar {
          background: #fce4ef;
          padding: 15px 30px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .navbar a {
          text-decoration: none;
          color: #333;
          margin: 0 10px;
        }

        .navbar .logo {
          color: #c02670;
          font-size: 23px;
          font-weight: bold;
        }

        .navbar button,
        .navbar .signup-btn {
          background: #d63384;
          color: white;
          border: none;
          padding: 8px 14px;
          border-radius: 5px;
          cursor: pointer;
          text-decoration: none;
        }

        .navbar a:hover,
        .navbar button:hover {
          color: #d63384;
          opacity: 0.8;
        }

        .navbar button:active,
        .navbar .signup-btn:active {
          opacity: 0.5;
        }

        .welcome {
          color: #c02670;
          font-weight: bold;
        }
      `}</style>

      <nav className="navbar">
        <Link to="/" className="logo">
          Alora Boutique
        </Link>

        <div>
          <Link to="/">Home</Link>

          <Link to="/collection">Collection</Link>

          <Link to="/cart">
            Cart ({cartCount})
          </Link>

          {currentUser ? (
            <>
              <span className="welcome">
                Hi, {currentUser.name}
              </span>

              <button onClick={onLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>

              <Link to="/login?mode=signup" className="signup-btn">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
