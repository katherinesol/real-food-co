// ProductForm - Add new product with useId

import { useState, useId, useContext } from "react";
import { ProductContext } from "../context/ProductContext";

function ProductForm() {
  const { addProduct } = useContext(ProductContext);
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Snacks");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const nameId = useId();
  const brandId = useId();
  const descId = useId();
  const catId = useId();
  const priceId = useId();
  const imageId = useId();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newProduct = {
      name,
      brand,
      description,
      category,
      price: parseFloat(price),
      image
    };

    addProduct(newProduct);

    setName("");
    setBrand("");
    setDescription("");
    setCategory("Snacks");
    setPrice("");
    setImage("");
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>

      <label htmlFor={nameId}>Product Name</label>
      <input
        id={nameId}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Product name"
        required
      />

      <label htmlFor={brandId}>Brand</label>
      <input
        id={brandId}
        type="text"
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        placeholder="Brand name"
        required
      />

      <label htmlFor={descId}>Description</label>
      <textarea
        id={descId}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Product description"
        required
      />

      <label htmlFor={catId}>Category</label>
      <select id={catId} value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Snacks">Snacks</option>
        <option value="Beverages">Beverages</option>
        <option value="Pantry Staples">Pantry Staples</option>
        <option value="Refrigerated">Refrigerated</option>
        <option value="Frozen">Frozen</option>
      </select>

      <label htmlFor={priceId}>Price</label>
      <input
        id={priceId}
        type="number"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="0.00"
        required
      />

      <label htmlFor={imageId}>Image URL</label>
      <input
        id={imageId}
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        placeholder="https://..."
        required
      />

      <button type="submit">Add Product</button>
    </form>
  );
}

export default ProductForm;