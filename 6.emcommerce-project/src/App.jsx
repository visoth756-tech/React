import { Routes, Route } from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';

import { HomePage } from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { Tracking } from './pages/tracking/Tracking';
import { NotFoundPage } from './components/NotFoundPage';

import './App.css';

function App() {
  const [cart, setCart] = useState([]);
  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  }
  useEffect(() => {
    loadCart();
  }, []); // add the array to make it run or load the website once

  return (
    <Routes>
      <Route path="/" element={<HomePage cart={cart} loadCart={loadCart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={loadCart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route path="tracking/:orderId/:productId" element={<Tracking cart={cart} />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;