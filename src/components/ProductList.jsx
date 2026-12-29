import ProductCard from "./ProductCard";

function ProductList() {
  const products = [
    { id: 1, name: "Ordinateur", price: 5000 },
    { id: 2, name: "Souris", price: 150 },
    { id: 3, name: "Clavier", price: 250 }
  ];

  return (
    <div>
      <h2>Liste des produits</h2>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
        />
      ))}
    </div>
  );
}

export default ProductList;