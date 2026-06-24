import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductList({
  addToCart,
  search,
  category,
}) {

  const filteredProducts = products.filter(
    (product) => {

      const searchMatch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" ||
        product.category === category;

      return searchMatch && categoryMatch;
    }
  );

  return (
    <div className="product-list">

      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={addToCart}
        />
      ))}

    </div>
  );
}

export default ProductList;