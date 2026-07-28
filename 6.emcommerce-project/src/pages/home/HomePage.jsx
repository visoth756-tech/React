import axios from 'axios';

import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { ProductGrid } from './ProductGrid';

import './HomePage.css';
import { useCart } from '../../context/CartContext';
export function HomePage() {
  const [products, setProducts] = useState([]);

  const { cart } = useCart();
  useEffect(() => {
    // fetch('http://localhost:3000/api/products')
    //   .then((response) => {
    //     return response.json()
    //   }).then((data) => {
    //     console.log(data);
    //   })

    // axios.get('/api/products') // 'http://localhost:3000' is in vite.config.js
    //   .then((response) => {
    //     setProducts(response.data);
    //   });

    const getHomeData = async () => {
      const response = await axios.get('/api/products');
      setProducts(response.data);
    }
    getHomeData();
  }, []);


  return (
    <>
      <link rel="icon" href="images/home-favicon.png" />

      <title>Ecommerce Project</title>

      <Header cart={cart} />

      <div className="home-page">
        <ProductGrid products={products} />
      </div>

    </>

  );
}