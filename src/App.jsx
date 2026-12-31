import { useState } from "react";
import Header from "./Component/Header";
import Hero from "./Component/Hero";
import Cards from "./Component/Cards";
import Footer from "./Component/Footer";

function App() {
  const [cart, setCart] = useState(0);

  return (
    <>
      <Header cart={cart} />
      <main>
        <Hero />
        <Cards onBuy={() => setCart(cart + 1)} />
      </main>
      <Footer />
    </>
  );
}

export default App;