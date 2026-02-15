// ProductCard - Displays single product

import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="brand">{product.brand}</p>
      <p className="price">${product.price.toFixed(2)}</p>
      <Link to={`/product/${product.id}`} className="view-btn">View Details</Link>
    </div>
  );
}

export default ProductCard;