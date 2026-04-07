import React, { useContext, useState, useEffect } from 'react';  
import './Navbar.css';
import logo from '../Assets/Frontend_Assets/logo.png';
import cart_icon from '../Assets/Frontend_Assets/cart_icon.png'; 
import profile_icon from '../Assets/Frontend_Assets/profile_icon.png'; 
import { Link, useNavigate } from 'react-router-dom';
import { ShopeContext } from '../../Context/ShopeContext';

export const Navbar = () => {

    const [menu, setMenu] = useState("shop");
    const { getTotalCartItems } = useContext(ShopeContext);
    const navigate = useNavigate();
     
    const [isLoggedIn, setIsLoggedIn] = useState(false);
 
    useEffect(() => { 
        const token = localStorage.getItem('token');
        setIsLoggedIn(!!token);   
        const handleStorageChange = () => {
             const newToken = localStorage.getItem('token');
             setIsLoggedIn(!!newToken);
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);
 
    const handleLogout = () => { 
        localStorage.removeItem('token');
        localStorage.removeItem('loggedInUser');
        localStorage.removeItem('userEmail');
        
        setIsLoggedIn(false); 
        navigate('/');  
    };

    return (
        <div className="navbar">
            <div className="nav-logo">
                <img src={logo} alt="" />
                <p>VASTRAA</p>
            </div>
            
            <ul className="nav-menu">
                <li onClick={() => { setMenu("shop") }}><Link style={{ textDecoration: 'none' }} to='/'>Shop</Link>{menu === "shop" ? <hr /> : <></>}</li>
                <li onClick={() => { setMenu("mens") }}><Link style={{ textDecoration: 'none' }} to='/mens'>Men</Link>{menu === "mens" ? <hr /> : <></>}</li>
                <li onClick={() => { setMenu("womens") }}><Link style={{ textDecoration: 'none' }} to='/womens'>Women</Link>{menu === "womens" ? <hr /> : <></>}</li>
                <li onClick={() => { setMenu("kids") }}><Link style={{ textDecoration: 'none' }} to='/kids'>Kids</Link>{menu === "kids" ? <hr /> : <></>}</li>
            </ul>

            <div className="nav-login-cart"> 
                {isLoggedIn ? ( 
                    <> 
                        <Link to='/profile'>
                            <img src={profile_icon} alt="Profile" className="profile-icon" />
                        </Link>
                        {/* Logout button to clear the token */}
                        <button onClick={handleLogout} className='button'>Logout</button>
                    </>
                ) : ( 
                    <Link to='/logins'>
                        <button className='button'>Login</button>
                    </Link>
                )}

                <Link to='/cart'>
                    <img src={cart_icon} alt="" />
                </Link>
                <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
        </div>
    )
}

export default Navbar;