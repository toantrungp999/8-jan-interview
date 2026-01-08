import Inventory from "./components/inventory";
import ShoppingCart from "./components/shopping-cart";

import "./App.scss";
import useHook from "./useHook";

function App() {
  const { inventory, cart, onUpdateCart, onAddCart } = useHook();
  return (
    <div className="app">
      <div className="app__header">Shopping Cart</div>
      <div className="app__container">
        <Inventory inventory={inventory} onAddCart={onAddCart}></Inventory>
        <ShoppingCart cart={cart} onUpdateCart={onUpdateCart}></ShoppingCart>
      </div>
    </div>
  );
}

export default App;
