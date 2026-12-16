
import { useReducer, useState } from 'react';
import './App.css';

const products = [
  { id: 1, name: 'Wireless Headphones', price: 1499, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400' },
  { id: 2, name: 'Smart Watch', price: 2499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400' },
  { id: 3, name: 'Running Shoes', price: 1999, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
  { id: 4, name: 'Backpack', price: 999, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
  { id: 5, name: 'Sunglasses', price: 799, image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400' },
  { id: 6, name: 'Camera', price: 5999, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400' }
];

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      const existing = state.find(item => item.id === action.product.id);
      if (existing) {
        return state.map(item =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { ...action.product, quantity: 1 }];

    case 'INCREASE':
      return state.map(item =>
        item.id === action.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

    case 'DECREASE':
      return state
        .map(item =>
          item.id === action.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0);

    case 'REMOVE':
      return state.filter(item => item.id !== action.id);

    default:
      return state;
  }
}

function App() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState('');

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  const discountAmount = subtotal * discount / 100;
  const gst = (subtotal - discountAmount) * 0.18;
  const grandTotal = subtotal - discountAmount + gst;

  function applyCoupon() {
    if (coupon.trim().toUpperCase() === 'SAVE10') {
      setDiscount(10);
      setMessage('10% discount applied successfully!');
    } else {
      setDiscount(0);
      setMessage('Invalid coupon code.');
    }
  }

  return (
    <div className="app">
      <header>
        <h1>My Shopping Store</h1>
        <p>Find your favourite products</p>
        <h3>🛒 Cart Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}</h3>
      </header>

      <main>
        <section className="products-section">
          <h2>Our Products</h2>
          <div className="product-grid">
            {products.map(product => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>₹{product.price}</p>
                <button onClick={() => dispatch({ type: 'ADD', product })}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="cart-section">
          <h2>Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price} × {item.quantity}</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => dispatch({ type: 'DECREASE', id: item.id })}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => dispatch({ type: 'INCREASE', id: item.id })}>+</button>
                  <button className="remove" onClick={() => dispatch({ type: 'REMOVE', id: item.id })}>Remove</button>
                </div>
              </div>
            ))
          )}

          <div className="coupon">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={coupon}
              onChange={e => setCoupon(e.target.value)}
            />
            <button onClick={applyCoupon}>Apply</button>
            {message && <p>{message}</p>}
          </div>

          <div className="bill">
            <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
            <p>Discount: -₹{discountAmount.toFixed(2)}</p>
            <p>GST (18%): ₹{gst.toFixed(2)}</p>
            <h2>Grand Total: ₹{grandTotal.toFixed(2)}</h2>
          </div>
        </section>
      </main>

      <footer>
        <p>My Shopping Store | React Assignment 05</p>
      </footer>
    </div>
  );
}

export default App;
