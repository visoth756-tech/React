import { CheckoutHeader } from './CheckoutHeader';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';

import { useEffect, useState } from 'react';

import axios from 'axios';

import './CheckoutPage.css';
import { useCart } from '../../context/CartContext';

export function CheckoutPage() {
  const { cart } = useCart();
  const [deliveryOptions, setDeliveryOption] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  const fetchCheckoutData = async () => {
    let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime');
    setDeliveryOption(response.data);

    response = await axios.get('/api/payment-summary');
    setPaymentSummary(response.data);
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchCheckoutData();
  }, [cart]);

  // if (!cart.length || !deliveryOptions.length) {
  //   return <div>Loading...</div>;
  // }
  return (
    <>
      <link rel="icon" href="images/cart-favicon.png" />
      <title>Checkout</title>

      <CheckoutHeader paymentSummary={paymentSummary} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary deliveryOptions={deliveryOptions} />
          <PaymentSummary paymentSummary={paymentSummary} />
        </div>
      </div >
    </>
  );
}