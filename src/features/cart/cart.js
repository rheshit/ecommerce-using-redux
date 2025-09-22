import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { incrementQty, decrementQty, removeFromCart } from './cartSlice';

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);

  const totalPrice = cartItems
    .reduce((sum, item) => sum + (item.price || 0) * item.qty, 0)
    .toFixed(2);

  const handleSubmit = () => {
    alert('Thank you for shopping! Your order has been received.');
   
  };

  return (
    <div className="container my-4">
      <h3 className="fw-bold mb-4 text-center">🛒 Your Cart</h3>

      {cartItems.length > 0 ? (
        <>
          <div className="row g-3">
            {cartItems.map((item) => (
              <div key={item.id} className="col-12">
                <div className="card p-3 shadow-sm border-0 rounded-4">
                  <div className="d-flex gap-3 align-items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: 80, height: 80, objectFit: 'contain' }}
                      className="rounded"
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-1 text-truncate" style={{ width: 200 }} title={item.title}>
                        {item.title}
                      </h6>
                      <p className="mb-1 small text-muted">
                        Price: ${item.price !== undefined ? item.price.toFixed(2) : 'N/A'}
                      </p>
                      <div className="d-flex align-items-center gap-2 mt-1">
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => dispatch(decrementQty(item.id))}
                        >
                          −
                        </button>
                        <span className="fw-bold">{item.qty}</span>
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() => dispatch(incrementQty(item.id))}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      className="btn btn-sm btn-outline-dark"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-top pt-3 mt-4 text-end">
            <h5>
              Total: <span className="text-success">${totalPrice}</span>
            </h5>
            <button onClick={handleSubmit} className="btn btn-success w-100 py-2 mt-2">
              Proceed to Checkout
            </button>
          </div>
        </>
      ) : (
        <div className="text-center text-muted mt-5">
          <h5>Your cart is empty 🛒</h5>
          <button className="btn btn-outline-primary mt-3" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
