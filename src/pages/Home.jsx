// Home - Landing page with store info

import { useContext } from "react";
import { Link } from "react-router-dom";
import { ProductContext } from "../context/ProductContext";

function Home() {
  const { storeInfo } = useContext(ProductContext);

  return (
    <div className="home">
      <div className="hero">
        <h1>{storeInfo?.name || "Real Food Co."}</h1>
        <p className="tagline">{storeInfo?.description || "Real Ingredients, Real Fuel"}</p>
        <Link to="/shop" className="shop-btn">Shop Now</Link>
      </div>

      <section className="about">
        <h2>What We Believe</h2>
        <p>No seed oils. No preservatives. No artificial ingredients. Just real food that fuels your body the way nature intended.</p>
      </section>

      <section className="contact">
        <h2>Contact Us</h2>
        <p>{storeInfo?.phone_number || "416-533-2278"}</p>
      </section>
    </div>
  );
}

export default Home;