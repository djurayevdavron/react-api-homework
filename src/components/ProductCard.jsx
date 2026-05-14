function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p
        className={
          product.price > 100 ? "price expensive" : "price"
        }
      >
        ${product.price}
      </p>
      <p>{product.category}</p>
      <button>Add to Cart</button>
    </div>
  );
}
export default ProductCard;