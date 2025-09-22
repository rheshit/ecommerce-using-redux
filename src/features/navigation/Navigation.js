
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from './searchSlice';



function Navigation() {
  const dispatch = useDispatch();
  const inputValue = useSelector((state) => state.search.term);

  const handleInputChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light p-3 d-flex justify-content-between">
        <div className="d-flex justify-content-center align-item-center">
          <h2>ShopEASE</h2>
        </div>

        <div className="d-flex gap-4">
          <div className="d-flex justify-content-center align-items-center flex-column">
            <form className="d-flex gap-2 searchBar">
              <input
                className="form-control mr-sm-2"
                type="search"
                placeholder="Search"
                value={inputValue}
                onChange={handleInputChange}
                aria-label="Search"
              />
            </form>
          </div>

          <ul className="navbar-nav fs-5 gap-1">
            <li className="nav-item active navItem">
              <NavLink to="/home" className="nav-link navLink">
                🏠
              </NavLink>
            </li>
            <li className="nav-item navItem">
              <NavLink to="/about" className="nav-link navLink">
                About
              </NavLink>
            </li>
            <li className="nav-item navItem">
              <NavLink to="/contact" className="nav-link navLink">
                Contact
              </NavLink>
            </li>
            <li className="nav-item navItem">
              <NavLink to="/products" className="nav-link navLink">
                Products
              </NavLink>
            </li>
            <li className="nav-item navItem">
              <NavLink to="/cart" className="nav-link navLink">
                🛒
              </NavLink>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navigation;
