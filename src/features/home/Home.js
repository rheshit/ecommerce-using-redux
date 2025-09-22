import React, { useEffect } from 'react';

import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchHomeProducts } from './homeSlice';

function Home() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items, loading, error } = useSelector((state) => state.home);
  const searchTerm = useSelector((state) => state.search.term); 

  useEffect(() => {
    dispatch(fetchHomeProducts());
  }, [dispatch]);

  const handleBuyNow = (product) => {
    navigate('/cart', { state: { product, fromBuyNow: true } });
  };

  const filteredProducts = items.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="mt-4 px-3">
    
       <div id="carouselExampleAutoplaying" className="carousel slide mb-5" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/224516155a859134.jpeg?q=20" className="d-block w-100 rounded-3" alt="Slide 1" />
          </div>
          <div className="carousel-item">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/b2fb86cc770a2476.jpg?q=20" className="d-block w-100 rounded-3" alt="Slide 2" />
          </div>
          <div className="carousel-item">
            <img src="https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/a0dfb41a0f0dfe25.jpg?q=20" className="d-block w-100 rounded-3" alt="Slide 3" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      <div className="mb-5">
        <h3 className="mb-4 text-center fw-bold">🔥 Offer Products</h3>
        {loading && <p className="text-center">Loading...</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        <div className="row justify-content-center g-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-lg-3 col-md-4 col-sm-6 d-flex">
              <div className="card border rounded-4 shadow-sm w-100 text-center p-3">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    className="card-img-top mx-auto"
                    style={{ height: "140px", width: "auto", objectFit: "contain" }}
                    alt={product.title}
                  />
                </Link>
                <div className="card-body">
                  <h6 className="card-title">{product.title}</h6>
                  <p className="card-text mb-1 fw-bold text-success">Price: ${product.price.toFixed(2)}</p>
                  <p className="card-text text-muted" style={{ fontSize: '14px' }}>
                    ⭐ {product.rating.rate} ({product.rating.count} reviews)
                  </p>
                  <button
                    onClick={() => handleBuyNow(product)}
                    className="btn btn-outline-primary btn-sm"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
