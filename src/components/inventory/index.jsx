import { memo } from "react";
import InventoryItem from "../inventory-item";

import "./styles.scss";

function Inventory({ inventory, onAddCart }) {
  return (
    <div className="inventory">
      <div className="inventory__title">Available Inventory</div>
      <div className="inventory__container">
        {inventory.map((item) => (
          <InventoryItem key={item.name} item={item} onAddCart={onAddCart} />
        ))}
      </div>
    </div>
  );
}

export default memo(Inventory);
