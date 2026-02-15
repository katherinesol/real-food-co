// ProductDetail - Single product view with edit functionality

import { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

function ProductDetail() {
  const { id } = useParams();
  const { products, updateProduct } = useContext(ProductContext);
  const [isEditing, setIsEditing] = useState(false);
  const [newPrice, setNewPrice] = useState("");

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-detail">
        <p>Product not found.</p>
        <Link to="/shop">Back to Shop</Link>
      </div>
    );
  }

  const handlePriceUpdate = () => {
    if (newPrice) {
      updateProduct(product.id, { price: parseFloat(newPrice) });
      setIsEditing(false);
      setNewPrice("");
    }
  };

  return (
    <div className="product-detail">
      <Link to="/shop" className="back-link">← Back to Shop</Link>

      <div className="product-content">
        <img src={product.image} alt={product.name} />

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="brand">{product.brand}</p>
          <p className="category">{product.category}</p>
          <p className="description">{product.description}</p>

          <div className="price-section">
            {isEditing ? (
              <div className="edit-price">
                <input
                  type="number"
                  step="0.01"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder={product.price.toFixed(2)}
                />
                <button onClick={handlePriceUpdate}>Save</button>
                <button onClick={() => setIsEditing(false)}>Cancel</button>
              </div>
            ) : (
              <div className="display-price">
                <span className="price">${product.price.toFixed(2)}</span>
                <button onClick={() => setIsEditing(true)}>Edit Price</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;