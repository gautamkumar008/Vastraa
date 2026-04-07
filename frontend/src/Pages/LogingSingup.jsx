import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './CSS/LogingSingup.css';

const LogingSingup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    phone: '',
    state: '',
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validateForm = () => {
    const { name, username, email, password, phone, state, agree } = formData;

    if (!name || !username || !email || !password || !phone || !state) {
      alert("All fields are required!");
      return false;
    }

    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return false;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return false;
    }

    const phoneRegex = /^[0-9]{10,15}$/; // basic check: 10-15 digits
    if (!phoneRegex.test(phone)) {
      alert("Please enter a valid phone number (10-15 digits)");
      return false;
    }

    if (!agree) {
      alert("You must agree to the terms and privacy policy");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    try {
      const response = await fetch("http://localhost:4000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      if (data.success) {
        alert("Registration successful! Please login.");
        navigate('/logins'); // go to login page
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error during registration");
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Sign up</h1>
        <div className="loginsigup-fields">
          <input type="text" name="name" placeholder='Your Name' value={formData.name} onChange={handleChange} />
          <input type="text" name="username" placeholder='User Name' value={formData.username} onChange={handleChange} />
          <input type="email" name="email" placeholder='Email Address' value={formData.email} onChange={handleChange} />
          <input type="password" name="password" placeholder='Password' value={formData.password} onChange={handleChange} />
          <input type="text" name="phone" placeholder='Phone number' value={formData.phone} onChange={handleChange} />
          <input type="text" name="state" placeholder='Your State' value={formData.state} onChange={handleChange} />
        </div>
        <div className="logindigup-agree">
          <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange}/>
          <p>By continuing, I agree to the terms of use & privacy policy</p>
        </div>
        <button onClick={handleSubmit}>Continue</button>
        <p className="loginsigup-login">
          Already have an account? <span onClick={() => navigate('/logins')}>Login here</span>
        </p>
      </div>
    </div>
  )
}

export default LogingSingup;
