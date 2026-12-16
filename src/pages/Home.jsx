
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Alora Boutique</h1>

          <p>
            Discover beautiful outfits for every special moment.
            Find your style with our latest collections.
          </p>

          <Link to="/collection" className="main-btn">
            Explore Collection
          </Link>
        </div>
      </section>

      <section className="categories">
        <h2>Our Collections</h2>

        <div className="category-grid">
          <div className="category-card">
            <img src="/img2.jpg" alt="Traditional collection" />
            <h3>Traditional Wear</h3>
          </div>

          <div className="category-card">
            <img src="/img3.jpg" alt="Casual collection" />
            <h3>Casual Wear</h3>
          </div>

          <div className="category-card">
            <img src="/img4.jpg" alt="Formal collection" />
            <h3>Formal Wear</h3>
          </div>

          <div className="category-card">
            <img src="/img5.jpg" alt="Party collection" />
            <h3>Party Wear</h3>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
