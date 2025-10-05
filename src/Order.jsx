import React from 'react';
import { Link } from 'react-router-dom';
import './order.css';

function Order({ cart, clearCart }) {
  return (
    <div className="container3">
      <h2>Order Confirmed!</h2>
      <p>You ordered {cart.length} items.</p>

      <Link to="/"><button className='button1' onClick={clearCart}> Go Home</button></Link>
    </div>
  );
}

export default Order;