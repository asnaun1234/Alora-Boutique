
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ onLoginSuccess }) {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(
    new URLSearchParams(window.location.search).get("mode") === "signup"
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  function getUsers() {
    return JSON.parse(
      localStorage.getItem("aloraDemoUsers") || "[]"
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    const users = getUsers();

    if (isSignup) {
      if (!name.trim()) {
        setMessage("Please enter your name.");
        return;
      }

      if (password.length < 8) {
        setMessage("Password must contain at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }

      const exists = users.some(
        (user) => user.email === email
      );

      if (exists) {
        setMessage("This email is already registered.");
        return;
      }

      const newUser = {
        name,
        email,
        password,
      };

      localStorage.setItem(
        "aloraDemoUsers",
        JSON.stringify([...users, newUser])
      );

      loginUser(newUser);
    } else {
      const existingUser = users.find(
        (user) =>
          user.email === email &&
          user.password === password
      );

      if (!existingUser) {
        setMessage("Invalid email or password.");
        return;
      }

      loginUser(existingUser);
    }
  }

  function loginUser(user) {
    const loggedInUser = {
      name: user.name,
      email: user.email,
    };

    localStorage.setItem(
      "aloraUser",
      JSON.stringify(loggedInUser)
    );

    onLoginSuccess?.(loggedInUser);

    navigate("/cart");
  }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>

        {isSignup && (
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isSignup && (
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(e.target.value)
            }
            required
          />
        )}

        {message && (
          <p className="error-message">{message}</p>
        )}

        <button type="submit" className="main-btn">
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <p>
          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            className="text-btn"
            onClick={() => {
              setIsSignup(!isSignup);
              setMessage("");
            }}
          >
            {isSignup ? " Login" : " Sign Up"}
          </button>
        </p>

        <Link to="/">Back to Home</Link>
      </form>
    </div>
  );
}

export default Login;
