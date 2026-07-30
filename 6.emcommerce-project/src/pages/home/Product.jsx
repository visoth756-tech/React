import React, { useState } from 'react'
import { formatMoney } from '../../utils/money';
import axios from 'axios';
import { useCart } from '../../context/CartContext';

export default function Product({ product }) {
  const { loadCart } = useCart();
  const [qty, setQty] = useState(1);
  const [showAddMessage, setShowAddMessage] = useState(false);

  const handleAddCart = async () => {
    await axios.post('/api/cart-items', {
      productId: product.id,
      quantity: qty
    });
    await loadCart();

    setShowAddMessage(true);

    setTimeout(() => {
      setShowAddMessage(false);
    }, 2000)
  }

  const handleQtySelected = (e) => {
    const qtySelected = Number(e.target.value);
    setQty(qtySelected);
  }
  return (
    <div className="product-container">
      <div className="product-image-container">
        <img className="product-image"
          src={product.image} />
      </div>

      <div className="product-name limit-text-to-2-lines">
        {product.name}
      </div>

      <div className="product-rating-container">
        <img className="product-rating-stars"
          src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
        <div className="product-rating-count link-primary">
          {product.rating.count}
        </div>
      </div>

      <div className="product-price">
        {formatMoney(product.priceCents)}
      </div>

      <div className="product-quantity-container">
        <select value={qty} onChange={handleQtySelected}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div
        className="added-to-cart"
        style={{ opacity: showAddMessage ? 1 : 0 }}
      >
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button className="add-to-cart-button button-primary"
        onClick={handleAddCart}
      >
        Add to Cart
      </button>
    </div>
  )
}
