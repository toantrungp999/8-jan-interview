import { memo } from "react";

import "./styles.scss";

function ShoppingCartItem({ item, onUpdateCart }) {
  return (
    <div className="shopping-cart-item">
      <div className="shopping-cart-item__name">{item.name}</div>
      <div className="shopping-cart-item__price">${item.unitPrice}</div>
      <div className="shopping-cart-item__control">
        <div className="shopping-cart-item__quantity">{item.quantity}</div>
        <button onClick={() => onUpdateCart(item.name, item.quantity + 1)}>
          +
        </button>
        <button onClick={() => onUpdateCart(item.name, item.quantity - 1)}>
          -
        </button>
        <button onClick={() => onUpdateCart(item.name, 0)}>
          Remove
        </button>
      </div>
    </div>
  );
}

export default memo(ShoppingCartItem);
