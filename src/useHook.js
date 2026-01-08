import { useCallback, useEffect, useState } from "react";


export default function useHook() {
  const [inventory, setInventory] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setInventory([
      { name: "bacon", unitPrice: 10.99, quantity: 10 },
      { name: "eggs", unitPrice: 3.99, quantity: 10 },
      { name: "cheese", unitPrice: 6.99, quantity: 10 },
      { name: "chives", unitPrice: 1.0, quantity: 10 },
      { name: "wine", unitPrice: 11.99, quantity: 10 },
      { name: "brandy", unitPrice: 17.55, quantity: 10 },
      { name: "bananas", unitPrice: 0.69, quantity: 10 },
      { name: "ham", unitPrice: 2.69, quantity: 10 },
      { name: "tomatoes", unitPrice: 3.26, quantity: 10 },
      { name: "tissue", unitPrice: 8.45, quantity: 10 },
    ]);
    setCart([
      { name: "bacon", unitPrice: 10.99, quantity: 2 },
      { name: "eggs", unitPrice: 3.99, quantity: 2 },
      { name: "cheese", unitPrice: 6.99, quantity: 2 },
      { name: "chives", unitPrice: 1.0, quantity: 2 },
    ]);
  }, []);

  const onUpdateCart = useCallback(
    (name, quantity) => {
      const existCartIdx = cart.findIndex((item) => item.name === name);
      if (quantity < 0) {
        return;
      }

      if (existCartIdx !== -1) {
        if (quantity === 0) {
          setCart((prev) => prev.filter((item) => item.name !== name));
        } else {
          setCart((prev) => {
            prev[existCartIdx].quantity = quantity;
            return [...prev];
          });
        }
      } else {
        const newCart = inventory.find((item) => item.name === name);
        setCart((prev) => [
          ...prev,
          { name: newCart.name, unitPrice: newCart.unitPrice, quantity },
        ]);
      }
    },
    [inventory, cart]
  );

  const onAddCart = useCallback(
    (name) => {
      const existCart = cart.find((item) => item.name === name);
      onUpdateCart(name, existCart ? existCart.quantity + 1 : 1);
    },
    [cart, onUpdateCart]
  );

  return { inventory, cart, onUpdateCart, onAddCart };
}
