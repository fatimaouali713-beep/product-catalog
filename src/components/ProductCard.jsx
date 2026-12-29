function ProductCard({ name, price, image }) {
  return (
    <article className="product-card">
      <img src={image} alt={name} width="200" />
      <h2>{name}</h2>
      <p>Prix : {price} DH</p>
    </article>
  );
}

export default ProductCard;