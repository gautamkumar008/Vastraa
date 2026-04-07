import React, { useContext, useState, useEffect } from "react";
import axios from "axios";
import { ShopeContext } from "../../Context/ShopeContext";
import "./CheckoutPage.css";

const CheckoutPage = () => {
  const { cartItems, all_product, getTotalCartAmount, removeFromCart } =
    useContext(ShopeContext);
  const [localUser, setLocalUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      const userObj = JSON.parse(storedUser);
      setLocalUser(userObj); 
    }
  }, []); 

  const [address, setAddress] = useState({
    name: "", 
    street: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
    phone: "", 
  });

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [loading, setLoading] = useState(false);

  const products = all_product
    .filter((p) => cartItems[p.id] > 0)
    .map((p) => ({
      id: p.id,
      name: p.name,
      image: p.image,
      price: p.new_price,
      quantity: cartItems[p.id],
      totalPrice: p.new_price * cartItems[p.id],
    }));

  const totalAmount = getTotalCartAmount();

  const handleOrder = async () => {
    if (!localUser || !localUser.id) {
      alert("Please login first to place an order!");
      return;
    }

    if (products.length === 0) {
      alert("🛒 Your cart is empty!");
      return;
    }

    if (!address.name || !address.street || !address.city || !address.pincode || !address.phone) {
        alert("Please fill in all shipping details.");
        return;
    }

    const orderData = {

      userId: localUser.id, 
      username: localUser.username || localUser.name || "N/A", 
      email: localUser.email,
      products,
      totalAmount,

      address: {
        name: address.name, 
        street: address.street,
        city: address.city,
        state: address.state,
        postalCode: address.pincode, 
        country: address.country,
        phone: address.phone,
      },
    };

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4000/createorder", orderData);
      setLoading(false);

      if (res.data.success) {
        alert("✅ Order placed successfully! Order ID: " + res.data.order._id);
        Object.keys(cartItems).forEach((id) => removeFromCart(Number(id)));
        // navigate('/orders');
      } else {
        alert("Failed to place order! Server response: " + res.data.message);
      }
    } catch (err) {
      console.error("Axios Error:", err);
      alert("⚠️ Server error while placing order!");
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page container my-5">
      <h2>🛍 Checkout</h2>

      <div className="row">
        <div className="col-md-7 cart-summary">
          <h4>Your Cart Summary</h4>
          {products.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {products.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="product-img"
                      />
                    </td>
                    <td>{item.name}</td>
                    <td>₹{item.price}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <div className="total-section">
            <h5>
              Total Amount: <span>₹{totalAmount}</span>
            </h5>
          </div>
        </div>

        <div className="col-md-5 checkout-form">
          <h4>Shipping Details</h4>

          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            value={address.name}
            onChange={(e) => setAddress({ ...address, name: e.target.value })}
            placeholder="Recipient's Name" required
          />
          
          <label className="form-label">Phone Number</label>
          <input
            type="text"
            className="form-control"
            value={address.phone}
            onChange={(e) => setAddress({ ...address, phone: e.target.value })}
            placeholder="e.g., 9876543210" required
          />

          <label className="form-label">Street/House No.</label>
          <input
            type="text"
            className="form-control"
            value={address.street}
            onChange={(e) => setAddress({ ...address, street: e.target.value })}
            placeholder="123 Main Street" required
          />

          <label className="form-label">City</label>
          <input
            type="text"
            className="form-control"
            value={address.city}
            onChange={(e) => setAddress({ ...address, city: e.target.value })}
            placeholder="New Delhi" required
          />

          <label className="form-label">State</label>
          <input
            type="text"
            className="form-control"
            value={address.state}
            onChange={(e) => setAddress({ ...address, state: e.target.value })}
            placeholder="Delhi" required
          />

          <label className="form-label">Pincode</label>
          <input
            type="text"
            className="form-control"
            value={address.pincode}
            onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
            placeholder="110001" required
          />

          <h4 className="mt-4">Payment Method</h4>
          <select
            className="form-select"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="Cash on Delivery">Cash on Delivery</option>
            <option value="Online Payment" disabled>
              Online Payment (Coming Soon)
            </option>
          </select>

          <button
            className="btn btn-dark mt-4"
            onClick={handleOrder}
            disabled={loading}
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;