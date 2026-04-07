// import React, { useEffect, useState } from 'react';
// import './ListUsers.css';
// import cross_icon from '../../assets/cross_icon.png';

// const ListUsers = () => {
//   const [allUsers, setAllUsers] = useState([]);

//   const fetchUsers = async () => {
//     try {
//       const res = await fetch('http://localhost:4000/allusers');
//       const data = await res.json();
//       setAllUsers(data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const removeUser = async (username) => {
//     const confirmDelete = window.confirm("Are you sure you want to delete this user?");
//     if (!confirmDelete) return;

//     try {
//       const res = await fetch('http://localhost:4000/removeuser', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ username })
//       });
//       const data = await res.json();
//       if (data.success) {
//         alert(data.message);
//         setAllUsers(prev => prev.filter(user => user.username !== username));
//       } else {
//         alert(data.message || "Failed to delete user");
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Error deleting user");
//     }
//   };

//   return (
//     <div className='listusers'>
//       <h1>All Users</h1>
//       <table className="listusers-table">
//         <thead>
//           <tr>
//             <th>Name</th>
//             <th>Username</th>
//             <th>Email</th>
//             <th>Phone</th>
//             <th>State</th>
//             <th>Type</th>
//             <th>Remove</th>
//           </tr>
//         </thead>
//         <tbody>
//           {allUsers.map((user) => (
//             <tr key={user._id}>
//               <td data-label="Name">{user.name}</td>
//               <td data-label="Username">{user.username}</td>
//               <td data-label="Email">{user.email}</td>
//               <td data-label="Phone">{user.phone}</td>
//               <td data-label="State">{user.state}</td>
//               <td data-label="Type">{user.type}</td>
//               <td data-label="Remove">
//                 <img 
//                   className='listusers-remove-icon' 
//                   src={cross_icon} 
//                   alt="remove" 
//                   onClick={() => removeUser(user.username)} 
//                 />
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ListUsers;
import React, { useEffect, useState } from 'react';
import './ListUsers.css';
import cross_icon from '../../assets/cross_icon.png';

const ListUsers = () => {
  const [allUsers, setAllUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:4000/allusers');
      const data = await res.json();
      setAllUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const removeUser = async (username) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if (!confirmDelete) return;

    try {
      const res = await fetch('http://localhost:4000/removeuser', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      const data = await res.json();
      if (data.success) {
        alert(data.message);
        setAllUsers(prev => prev.filter(user => user.username !== username));
      } else {
        alert(data.message || "Failed to delete user");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting user");
    }
  };

  return (
    <div className='listusers'>
      <h1>All Users</h1>
      <div className="listusers-table-container">
        <table className="listusers-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Phone</th>
              <th>State</th>
              <th>Type</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((user) => (
              <tr key={user._id}>
                <td data-label="Name">{user.name}</td>
                <td data-label="Username">{user.username}</td>
                <td data-label="Email">{user.email}</td>
                <td data-label="Phone">{user.phone}</td>
                <td data-label="State">{user.state}</td>
                <td data-label="Type">{user.type}</td>
                <td data-label="Remove">
                  <img 
                    className='listusers-remove-icon' 
                    src={cross_icon} 
                    alt="remove" 
                    onClick={() => removeUser(user.username)} 
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListUsers;
