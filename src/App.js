import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './features/home/Home';
import ProductList from './features/productList/ProductList';
import Navigation from './features/navigation/Navigation';
import About from './features/about/About';
import Contact from './features/contact/Contact';
import ProductDetails from './features/productDetails/productDetails';
import Cart from './features/cart/cart';
import Login from './features/login/login'
import { useSelector } from 'react-redux';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useSelector(state => state.login);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <div className="App">
      <header>
        <Navigation />
      </header>
      <main>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/" element={<Login />} />

    
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
