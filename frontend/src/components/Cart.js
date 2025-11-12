import React from 'react';
import { useCart } from './CartContext';

function Cart({ onClose }) {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-md w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-black">&times;</button>
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul className="mb-4">
              {cart.map(item => (
                <li key={item.id} className="flex justify-between items-center mb-2">
                  <span>{item.title} x {item.qty}</span>
                  <span>${(item.price * item.qty).toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.id)} className="ml-2 text-red-500">Remove</button>
                </li>
              ))}
            </ul>
            <div className="font-bold mb-4">Total: ${total.toFixed(2)}</div>
            <button className="bg-green-600 text-white px-4 py-2 rounded w-full mb-2">Checkout</button>
            <button onClick={clearCart} className="bg-gray-300 text-black px-4 py-2 rounded w-full">Clear Cart</button>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;
