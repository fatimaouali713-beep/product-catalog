import Header from "./components/Header";
import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div>
      <Header />
      <ProductCard
        name="Ordinateur"
        price={3500}
        image="https://placehold.co/200x150"
      />
    </div>
  );
}

export default App;