import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import "../styles/products.css";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <div className="products-section">
      <h2 className="section-title">Task 1: Products Showcase</h2>   
      <div className="products-grid">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
export default Products;