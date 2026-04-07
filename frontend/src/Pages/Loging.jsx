import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CSS/LogingSingup.css";

const Loging = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert("✅ Login successful!");
 
        const userData = {
          id: data.user?.id,  
          name: data.user?.name,
          email: data.user?.email,
          token: data.token,
        };

        localStorage.setItem("loggedInUser", JSON.stringify(userData));
        localStorage.setItem("token", data.token); 
        localStorage.setItem("userEmail", data.user?.email);
        
        localStorage.setItem("userId", data.user?.id); 
        
        window.location.href = "/";
  
      } else {
        alert(data.error || "❌ Invalid email or password");
      }
    } catch (error) {
      console.error("⚠️ Login error:", error);
      alert("⚠️ Server error during login");
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Login</h1>
        <div className="loginsigup-fields">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <button onClick={handleSubmit}>Login</button>

        <p className="loginsigup-login">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/singup")}
            style={{ color: "#ff4141", cursor: "pointer" }}
          >
            Sign up here
          </span>
        </p>
      </div>
    </div>
  );
};

export default Loging;
