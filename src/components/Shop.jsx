import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../CartContext';

// Dummy data for our shoe store
const SHOES = [
  { id: 1, name: 'Air Zoom Pegasus', price: 120, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80' },
  { id: 2, name: 'Ultraboost 21', price: 180, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&q=80' },
  { id: 3, name: 'Classic Leather', price: 80, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&q=80' },
  { id: 4, name: 'Air Force 1', price: 100, image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&q=80' },
];

const Shop = () => {
  const { cart, addToCart, cartTotal } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="shop-container">
      <div className="product-list">
        <h2>Latest Arrivals</h2>
        <div className="grid">
          {SHOES.map((shoe) => (
            <div key={shoe.id} className="product-card">
              <img src={shoe.image} alt={shoe.name} />
              <div className="product-info">
                <h3>{shoe.name}</h3>
                <p className="price">${shoe.price}</p>
                <button className="btn primary" onClick={() => addToCart(shoe)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cart-sidebar">
        <h2>Your Cart</h2>
        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="item-details">
                    <span className="item-name">{item.name}</span>
                    <span className="item-qty">x{item.quantity}</span>
                  </div>
                  <span className="item-price">${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div className="total">
                <span>Total:</span>
                <span>${cartTotal}</span>
              </div>
              <button 
                className="btn checkout" 
                onClick={() => navigate('/payment')}
              >
                Proceed to Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Shop;
