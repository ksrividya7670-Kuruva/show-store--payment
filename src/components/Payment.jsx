import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../CartContext';

const Payment = () => {
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate payment processing
    setTimeout(() => {
      setIsSuccess(true);
      clearCart();
    }, 1000);
  };

  if (isSuccess) {
    return (
      <div className="payment-container success-view">
        <div className="success-icon">✓</div>
        <h2>Payment Successful!</h2>
        <p>Thank you for your purchase. Your premium shoes are on the way.</p>
        <button className="btn primary" onClick={() => navigate('/')}>
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <button className="btn outline back-btn" onClick={() => navigate('/')}>
        ← Back to Shopping
      </button>
      
      <div className="payment-layout">
        <div className="payment-form-section">
          <h2>Payment Details</h2>
          <form className="payment-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name on Card</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleInputChange} 
                placeholder="John Doe" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Card Number</label>
              <input 
                type="text" 
                name="cardNumber" 
                value={formData.cardNumber} 
                onChange={handleInputChange} 
                placeholder="0000 0000 0000 0000" 
                maxLength="16"
                required 
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label>Expiry Date</label>
                <input 
                  type="text" 
                  name="expiry" 
                  value={formData.expiry} 
                  onChange={handleInputChange} 
                  placeholder="MM/YY" 
                  maxLength="5"
                  required 
                />
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input 
                  type="password" 
                  name="cvv" 
                  value={formData.cvv} 
                  onChange={handleInputChange} 
                  placeholder="123" 
                  maxLength="3"
                  required 
                />
              </div>
            </div>
            
            <button type="submit" className="btn submit-payment" disabled={cart.length === 0}>
              Pay ${cartTotal}
            </button>
          </form>
        </div>

        <div className="order-summary-section">
          <h2>Order Summary</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <div className="summary-items">
                {cart.map((item) => (
                  <div key={item.id} className="summary-item">
                    <span>{item.quantity}x {item.name}</span>
                    <span>${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="summary-total">
                <strong>Total to Pay:</strong>
                <strong>${cartTotal}</strong>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Payment;
