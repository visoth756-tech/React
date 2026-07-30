import { Routes, Route } from 'react-router';
import { useEffect, useState } from 'react';
import axios from 'axios';

import { HomePage } from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { Tracking } from './pages/tracking/Tracking';
import { NotFoundPage } from './components/NotFoundPage';
import { CartContext } from './context/CartContext'
import './App.css';

window.axios = axios;

function App() {
  const [cart, setCart] = useState([]);
  const loadCart = async () => {
    const response = await axios.get('/api/cart-items?expand=product');
    setCart(response.data);
  }
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadCart();
  }, []); // add the array to make it run or load the website once

  return (
    <CartContext.Provider value={{ cart, loadCart }}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="tracking/:orderId/:productId" element={<Tracking />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </CartContext.Provider>
  );
}

export default App;