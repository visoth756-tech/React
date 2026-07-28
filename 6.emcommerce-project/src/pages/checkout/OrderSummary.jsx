import { DeliveryOption } from "./DeliveryOption";
import { CartItemDetails } from "./CartItemDetails";
import { DeliveryDate } from "../../components/DeliveryDate";
import { useCart } from "../../context/CartContext";

export function OrderSummary({ deliveryOptions }) {
  const { cart } = useCart();

  if (!cart.length) {
    return <div>No Cart Added</div>;
  }

  if (!deliveryOptions.length) {
    return <div>Delivery loading...</div>;
  }

  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 && cart.length > 0 && cart.map((cartItem) => {

        return (
          <div key={cartItem.productId} className="cart-item-container">
            <DeliveryDate cartItem={cartItem} deliveryOptions={deliveryOptions} />

            <div className="cart-item-details-grid">
              <CartItemDetails cartItem={cartItem} />

              <DeliveryOption cartItem={cartItem} deliveryOptions={deliveryOptions} />
            </div>
          </div>
        );
      })}

    </div>
  );
}