// import React, { useEffect, useState } from 'react';
// import './ListOrders.css';

// const ListOrders = () => {
//     const [orders, setOrders] = useState([]);

//     const fetchOrders = async () => {
//         try {
//             const res = await fetch('http://localhost:4000/allorders');
//             const data = await res.json();
//             setOrders(data);
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     const confirmOrder = async (orderId) => {
//         try {
//             const res = await fetch('http://localhost:4000/confirmorder', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ orderId })
//             });
//             const data = await res.json();
//             if (data.success) {
//                 setOrders(prev => prev.map(o => o._id === orderId ? data.order : o));
//             } else {
//                 alert(data.message);
//             }
//         } catch (err) {
//             console.error(err);
//             alert("Server error while confirming order");
//         }
//     };

//     // ✅ New: delete order
//     const deleteOrder = async (orderId) => {
//         if (!window.confirm("Are you sure you want to delete this order?")) return;

//         try {
//             const res = await fetch('http://localhost:4000/removeorder', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ orderId })
//             });
//             const data = await res.json();
//             if (data.success) {
//                 // remove from UI
//                 setOrders(prev => prev.filter(o => o._id !== orderId));
//                 alert("Order deleted successfully");
//             } else {
//                 alert(data.message);
//             }
//         } catch (err) {
//             console.error(err);
//             alert("Server error while deleting order");
//         }
//     };

//     useEffect(() => {
//         fetchOrders();
//     }, []);

//     return (
//         <div className='listorders'>
//             <h1>All Orders</h1>
//             <div className="listorders-table-container">
//                 <table className="listorders-table">
//                     <thead>
//                         <tr>
//                             <th>User</th>
//                             <th>Email</th>
//                             <th>Products</th>
//                             <th>Total Amount</th>
//                             <th>Status</th>
//                             <th>Action</th>
//                         </tr>
//                     </thead>
//                     <tbody>
//                         {orders.map(order => (
//                             <tr 
//                                 key={order._id} 
//                                 className={order.status === 'Confirmed' ? 'confirmed' : 'not-confirmed'}
//                             >
//                                 <td data-label="User">{order.username}</td>
//                                 <td data-label="Email">{order.email}</td>
//                                 <td data-label="Products">
//                                     <div className='listorders-products'>
//                                         {order.products.map(p => (
//                                             <div key={p.id} className='listorders-product'>
//                                                 <img src={p.image} alt={p.name} />
//                                                 <p>{p.name}</p>
//                                                 <p>Qty: {p.quantity}</p>
//                                                 <p>Total: ₹{p.totalPrice}</p>
//                                             </div>
//                                         ))}
//                                     </div>
//                                 </td>
//                                 <td data-label="Total Amount">₹{order.totalAmount}</td>
//                                 <td data-label="Status">{order.status}</td>
//                                 <td data-label="Action">
//                                     <button 
//                                         disabled={order.status === 'Confirmed'}
//                                         onClick={() => confirmOrder(order._id)}
//                                     >
//                                         Confirm
//                                     </button>
//                                     <button 
//                                         className="delete-btn"
//                                         onClick={() => deleteOrder(order._id)}
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// };

// export default ListOrders;


import React, { useEffect, useState } from 'react';
import './ListOrders.css';

const ListOrders = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:4000/allorders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  const confirmOrder = async (orderId) => {
    try {
      const res = await fetch('http://localhost:4000/confirmorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId })
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? data.order : o));
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error while confirming order");
    }
  };

  const deleteOrder = async (orderId) => {
    if (!window.confirm("Are you sure you want to delete this order?")) return;

    try {
      const res = await fetch('http://localhost:4000/removeorder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId })
      });
      const data = await res.json();
      if (data.success) {
        setOrders(prev => prev.filter(o => o._id !== orderId));
        alert("Order deleted successfully");
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error while deleting order");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className='listorders'>
      <h1>All Orders</h1>
      <div className="listorders-table-container">
        <table className="listorders-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Address</th>
              <th>Products</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr
                key={order._id}
                className={order.status === 'Confirmed' ? 'confirmed' : 'not-confirmed'}
              >
                <td data-label="User">{order.username}</td>
                <td data-label="Email">{order.email}</td>

                {/* 🏠 ADDRESS DISPLAY */}
                <td data-label="Address">
                  {order.address ? (
                    <div className="listorders-address">
                      <p><strong>{order.address.name}</strong></p>
                      <p>{order.address.street}</p>
                      <p>{order.address.city}, {order.address.state}</p>
                      <p>{order.address.postalCode}</p>
                      <p>{order.address.country}</p>
                      <p>{order.address.phone}</p>
                    </div>
                  ) : (
                    <p>No address</p>
                  )}
                </td>

                {/* 🛍️ PRODUCTS DISPLAY */}
                <td data-label="Products">
                  <div className='listorders-products'>
                    {order.products.map(p => (
                      <div key={p.id} className='listorders-product'>
                        <img src={p.image} alt={p.name} />
                        <div>
                          <p>{p.name}</p>
                          <p>Qty: {p.quantity}</p>
                          <p>Total: ₹{p.totalPrice}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </td>

                <td data-label="Total Amount">₹{order.totalAmount}</td>
                <td data-label="Status">{order.status}</td>

                <td data-label="Action">
                  <button
                    disabled={order.status === 'Confirmed'}
                    onClick={() => confirmOrder(order._id)}
                  >
                    Confirm
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteOrder(order._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListOrders;
