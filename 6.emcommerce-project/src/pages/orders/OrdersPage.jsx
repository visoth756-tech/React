import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';

import axios from 'axios';

import './OrdersPage.css';
import { OrderGrid } from './OrderGrid';

export function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrderPage = async () => {
      const response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    }
    fetchOrderPage();
  }, []);

  return (
    <>
      <title>Orders</title>
      <link rel="icon" href="images/orders-favicon.png" />

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrderGrid orders={orders} />
      </div>
    </>
  );
}