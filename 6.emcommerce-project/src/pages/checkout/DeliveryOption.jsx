import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import axios from "axios";
import { useCart } from "../../context/CartContext";

export function DeliveryOption({ cartItem, deliveryOptions }) {
  const { loadCart } = useCart();

  return (
    <div className="delivery-options">
      <div className="delivery-options-title">
        Choose a delivery option:
      </div>
      {deliveryOptions.map((deliveryOption) => {
        let priceString = 'FREE Shipping';

        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shpping`;
        }

        const updateDeliveryOption = async () => {
          await axios.put(`/api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOption.id
          });
          await loadCart();
        };

        return (
          <div key={deliveryOption.id} className="delivery-option"
            onClick={updateDeliveryOption}
          >
            <input type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              onChange={() => { }}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`} />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
              </div>
              <div className="delivery-option-price">
                {priceString}
              </div>
            </div>
          </div>
        );
      })}

      <input type="radio"
        className="delivery-option-input"
        name="delivery-option-1" />
      <div>
        <div className="delivery-option-date">
          Monday, June 13
        </div>
        <div className="delivery-option-price">
          $9.99 - Shipping
        </div>
      </div>
    </div>
  );
}