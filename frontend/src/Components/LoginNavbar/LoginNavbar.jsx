import React, { useContext, useState, useEffect } from 'react';
import './LoginNavbar.css';
import logo from '../Assets/Frontend_Assets/logo.png';
import cart_icon from '../Assets/Frontend_Assets/cart_icon.png';
import { Link, useNavigate } from 'react-router-dom';
import { ShopeContext } from '../../Context/ShopeContext';

const LoginNavbar = () => {
  const [menu, setMenu] = useState('shop');
  const { getTotalCartItems } = useContext(ShopeContext);
  const navigate = useNavigate();

  // ✅ optional: check token (to avoid flash if user manually removes token)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/'); // redirect to homepage
  };

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="logo" />
        <p>VASTRAA</p>
      </div>

      <ul className="nav-menu">
        <li onClick={() => setMenu('shop')}>
          <Link style={{ textDecoration: 'none' }} to="/">Shop</Link>
          {menu === 'shop' && <hr />}
        </li>
        <li onClick={() => setMenu('mens')}>
          <Link style={{ textDecoration: 'none' }} to="/mens">Men</Link>
          {menu === 'mens' && <hr />}
        </li>
        <li onClick={() => setMenu('womens')}>
          <Link style={{ textDecoration: 'none' }} to="/womens">Women</Link>
          {menu === 'womens' && <hr />}
        </li>
        <li onClick={() => setMenu('kids')}>
          <Link style={{ textDecoration: 'none' }} to="/kids">Kids</Link>
          {menu === 'kids' && <hr />}
        </li>
      </ul>

      <div className="nav-login-cart">
        {/* 🔴 Always show Logout here */}
        {isLoggedIn && (
          <button className="button" onClick={handleLogout}>Logout</button>
        )}

        <Link to="/cart"><img src={cart_icon} alt="cart" /></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>

        <Link to="/profile">
          <button className="profile-icon"><i className="bi bi-person"></i></button>
        </Link>
      </div>
    </div>
  );
};

export default LoginNavbar;
