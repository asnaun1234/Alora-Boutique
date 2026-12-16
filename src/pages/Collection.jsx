
import { Link } from "react-router-dom";
import products from "../data/products";

function Collection() {
  const categories = [
    "Traditional",
    "Casual",
    "Formal",
    "Party Wear",
  ];

  return (
    <div className="collection-page">
      <h1>Explore Our Collections</h1>
      <p className="collection-subtitle">
        Find your perfect style
      </p>

      <div className="category-grid">
        {categories.map((category) => {
          const product = products.find(
            (item) => item.category === category
          );

          return (
            <Link
              to={`/collection/${category.toLowerCase().replace(" ", "-")}`}
              className="category-card"
              key={category}
            >
              <img
                src={product?.image}
                alt={category}
              />

              <div className="category-overlay">
                <h2>{category}</h2>
                <span>View Collection →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Collection;
