import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductDetails, clearProductDetails } from './productDetailsSlice';
import { addToCart } from '../cart/cartSlice';

function ProductDetails() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { product, loading, error } = useSelector((state) => state.productDetails);

  useEffect(() => {
    dispatch(fetchProductDetails(productId));

    return () => {
      dispatch(clearProductDetails());
    };
  }, [dispatch, productId]);

  const handleBuyNow = () => {
    dispatch(addToCart(product)); 
    navigate('/cart');           
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="text-center mt-5 text-danger">{error}</div>;
  if (!product) return null;

  return (
    <div className="container mt-5">
      <div className="row shadow p-4 rounded-5">
        <div className="col-md-6 text-center">
          <img
            src={product.image}
            alt={product.title}
            className="img-fluid rounded-4"
            style={{ maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>
        <div className="col-md-6 d-flex flex-column justify-content-center">
          <h2 className="mb-3">{product.title}</h2>
          <p className="text-muted mb-4">{product.description}</p>
          <h4 className="text-success mb-3">Price: ${product.price}</h4>
          <button className="btn btn-primary btn-lg w-100" onClick={handleBuyNow}>
            Buy Now 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
