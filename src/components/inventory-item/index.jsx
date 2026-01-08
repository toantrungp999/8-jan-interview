import { memo } from "react";

import "./styles.scss";

function InventoryItem({ item, onAddCart }) {
  return (
    <div className="inventory-item">
      <div className="inventory-item__name">{item.name}</div>
      <div className="inventory-item__price">${item.unitPrice}</div>
      <div className="inventory-item__quantity">qty: {item.quantity}</div>
      <button
        className="inventory-item__btn"
        onClick={() => onAddCart(item.name, 1)}
      >
        Add to cart
      </button>
    </div>
  );
}

export default memo(InventoryItem);
