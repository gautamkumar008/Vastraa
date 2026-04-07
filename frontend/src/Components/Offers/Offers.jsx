import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Offers.css';
import exclucive_img from '../Assets/Frontend_Assets/exclusive_image.png';

const Offers = () => {
  const navigate = useNavigate();

  const handleCheckNow = () => {
    navigate('/womens'); // replace with your actual women page route
  };

  return (
    <div className="offers">
      <div className="offers-left">
        <h1>Exclusive</h1>
        <h1>Offers for You</h1>
        <p>ONLY ON BEST SELLERS PRODUCTS</p>
        <button onClick={handleCheckNow}>Check Now</button> 
      </div>
      <div className="offers-right">
        <img src={exclucive_img} alt="Exclusive Offer" />
      </div>
    </div>
  );
};

export default Offers;
