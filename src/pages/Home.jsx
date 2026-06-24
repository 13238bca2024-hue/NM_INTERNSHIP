import { useState } from "react";
import ProductList from "../components/ProductList";

function Home({ addToCart }) {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  return (
    <div className="home">

      <h1> Mini E-Commerce Store</h1>

      <input
        type="text"
        placeholder="🔍 Search Products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Accessories">Accessories</option>
        <option value="Gaming">Gaming</option>
        <option value="Audio">Audio</option>
        <option value="Wearables">Wearables</option>
      </select>

      <ProductList
        addToCart={addToCart}
        search={search}
        category={category}
      />

    </div>
  );
}

export default Home;