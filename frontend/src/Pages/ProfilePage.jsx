import React, { useEffect, useState, useCallback } from "react";
import "../Pages/CSS/ProfilePage.css";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);


  const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const userId = storedUser?.id || localStorage.getItem("userId");
  const token = storedUser?.token || localStorage.getItem("token");
  const userEmail = storedUser?.email || localStorage.getItem("userEmail");

  const fetchUserDetails = useCallback(async () => {
    if (!userId || !token) {
      console.error("❌ Missing userId or token in localStorage");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(`http://localhost:4000/user/${userId}`, {
        method: 'GET',
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!res.ok) throw new Error(`Server responded with ${res.status}`);

      const data = await res.json();

      if (!data || Object.keys(data).length === 0) {
        console.error("❌ No user data found in response");
        setUser(null);
      } else {
        setUser(data); 
      }
    } catch (err) {
      console.error("⚠️ Error fetching user:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [userId, token]);
  const fetchUserOrders = useCallback(async (email) => {
    if (!email) return;
    setOrderLoading(true);
    try {

      const res = await fetch("http://localhost:4000/allorders"); 
      if (!res.ok) throw new Error("Error fetching orders");

      const allOrders = await res.json();
      const userOrders = allOrders.filter(
        (order) => order.email?.toLowerCase() === email?.toLowerCase()
      );
      setOrders(userOrders);
    } catch (err) {
      console.error("⚠️ Error fetching orders:", err);
    } finally {
      setOrderLoading(false);
    }
  }, []); 

  useEffect(() => {
    fetchUserDetails();
  }, [fetchUserDetails]); 

  useEffect(() => {
    if (user?.email) {
      fetchUserOrders(user.email);
    } else if (userEmail && !loading) {
        fetchUserOrders(userEmail); 
    }
  }, [user, userEmail, loading, fetchUserOrders]);

  if (loading) return <p className="text-center mt-5">Loading user details...</p>;
  if (!user)
    return <p className="text-center mt-5 text-danger">User not found or not logged in.</p>;

  return (
    <div className="profile-page container my-5">
      <h1 className="text-center mb-4 fw-bold">👤 Profile</h1>

      <div className="profile-details card p-4 shadow-sm mb-5">
        <h4 className="mb-3 text-primary">User Information</h4>
        <p><strong>Name:</strong> {user.name || storedUser.name}</p>
        <p><strong>Username:</strong> {user.username || "—"}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone || "—"}</p>
        <p><strong>State:</strong> {user.state || "—"}</p>
      </div>

      <div className="user-orders card p-4 shadow-sm">
        <h4 className="mb-3 text-success">🛍 My Orders</h4>
        {orderLoading ? (
          <p>Loading your orders...</p>
        ) : orders.length === 0 ? (
          <p>You haven’t placed any orders yet.</p>
        ) : (
          <div className="orders-list">
            {orders.map((order, index) => (
              <div key={order._id || index} className="order-card mb-4 p-3 border rounded">
                <h5>Order #{index + 1}</h5>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Date:</strong> {new Date(order.date).toLocaleString()}</p>
                <p><strong>Total Amount:</strong> ₹{order.totalAmount}</p>

                <h6 className="mt-3">Products:</h6>
                <ul>
                  {order.products.map((prod, i) => (
                    <li key={i}>
                      <img
                        src={prod.image}
                        alt={prod.name}
                        style={{ width: "50px", height: "50px", marginRight: "10px" }}
                      />
                      {prod.name} — ₹{prod.price} × {prod.quantity}
                    </li>
                  ))}
                </ul>

                {order.address && (
                  <>
                    <h6 className="mt-3">Delivery Address:</h6>
                    <p>
                      {order.address.name}, {order.address.street}, {order.address.city},{" "}
                      {order.address.state} - {order.address.postalCode},{" "}
                      {order.address.country}
                      <br />
                      📞 {order.address.phone}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;