import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './CartContext';
import Shop from './components/Shop';
import Payment from './components/Payment';
import './App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app-container">
          <header className="header">
            <h1>SoleStride Premium</h1>
          </header>
          
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Shop />} />
              <Route path="/payment" element={<Payment />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
