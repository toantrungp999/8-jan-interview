import { memo } from "react";
import ShoppingCartItem from "../shopping-cart-item";

import "./styles.scss";

function ShoppingCart({ cart, onUpdateCart }) {
  return (
    <div className="shopping-cart">
      <div className="shopping-cart__title">Cart Items</div>
      <div className="shopping-cart__container">
        {cart.map((item) => (
          <ShoppingCartItem
            key={item.name}
            item={item}
            onUpdateCart={onUpdateCart}
          />
        ))}
      </div>
    </div>
  );
}

export default memo(ShoppingCart);
