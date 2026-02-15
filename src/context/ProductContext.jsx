// ProductContext - Global state for products

import { createContext, useState, useEffect } from "react";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [storeInfo, setStoreInfo] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/products")
      .then(res => res.json())
      .then(data => setProducts(data));

    fetch("http://localhost:3001/store_info")
      .then(res => res.json())
      .then(data => setStoreInfo(data[0]));
  }, []);

  const addProduct = (newProduct) => {
    fetch("http://localhost:3001/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    })
      .then(res => res.json())
      .then(data => setProducts([...products, data]));
  };

  const updateProduct = (id, updatedFields) => {
    fetch(`http://localhost:3001/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFields),
    })
      .then(res => res.json())
      .then(updatedProduct => {
        setProducts(products.map(p => p.id === id ? updatedProduct : p));
      });
  };

  return (
    <ProductContext.Provider value={{ products, storeInfo, addProduct, updateProduct }}>
      {children}
    </ProductContext.Provider>
  );
}