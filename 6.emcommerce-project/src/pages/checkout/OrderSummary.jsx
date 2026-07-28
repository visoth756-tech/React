import { DeliveryOption } from "./DeliveryOption";
import { CartItemDetails } from "./CartItemDetails";
import { DeliveryDate } from "../../components/DeliveryDate";

export function OrderSummary({ cart, deliveryOptions, loadCart }) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 && cart.length > 0 && cart.map((cartItem) => {
        if (!cart.length) {
          return <div>Cart loading...</div>;
        }

        if (!deliveryOptions.length) {
          return <div>Delivery loading...</div>;
        }
        return (
          <div key={cartItem.productId} className="cart-item-container">
            <DeliveryDate cartItem={cartItem} deliveryOptions={deliveryOptions} />

            <div className="cart-item-details-grid">
              <CartItemDetails cartItem={cartItem} />

              <DeliveryOption cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
            </div>
          </div>
        );
      })}

    </div>
  );
}