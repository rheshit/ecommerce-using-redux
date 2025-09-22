import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAllProducts } from './productSlice';
import { useNavigate, Link } from 'react-router-dom';
import './productList.css';
import { addToCart } from '../cart/cartSlice';

function ProductList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items: products, loading, error } = useSelector((state) => state.product);
  const searchTerm = useSelector((state) => state.search.term);

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const displayProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBuyNow = (product) => {
    dispatch(addToCart(product));  
    navigate('/cart');             
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="container my-4">
      <h3 className="text-center fw-bold mb-4">All Products</h3>

      <div className="row g-4">
        {displayProducts.map((product) => (
          <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 d-flex">
            <div className="card shadow-sm rounded-4 w-100">
              <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
                <img
                  src={product.image}
                  className="card-img-top p-3"
                  alt={product.title}
                  style={{ height: '180px', objectFit: 'contain' }}
                />
                <h6 className="card-title mt-2">{product.title}</h6>
              </Link>
              <div className="card-body d-flex flex-column justify-content-between">
                <p className="fw-bold text-success mb-1">${product.price.toFixed(2)}</p>
                <button
                  onClick={() => handleBuyNow(product)}
                  className="btn btn-outline-primary mt-auto"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
