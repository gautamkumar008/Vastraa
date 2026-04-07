import React from 'react'
import './Sidebar.css'
import {Link} from 'react-router-dom';
import add_product_icon from '../../assets/Product_Cart.svg'
import list_product_icon from '../../assets/Product_list_icon.svg'
import ordes_icon from '../../assets/checklist.png'
import users_icon from '../../assets/profile-user.png'

const Sidebar = () => {
  return (
    <div className='sidebar'>
      <Link to={'/addproduct'} style={{textDecoration:"none"}}>
        <div className="sidebar-item">
          <img src={add_product_icon} alt="" />
          <p>Add Product</p>
        </div>
      </Link>
      <Link to={'/listproduct'} style={{textDecoration:"none"}}>
        <div className="sidebar-item">
          <img src={list_product_icon} alt="" />
          <p>Product List</p>
        </div>
      <Link to={'/users'} style={{textDecoration:"none"}}>
        <div className="sidebar-item icon">
          <img src={users_icon} alt="" />
          <p>Users</p>
        </div>
      </Link>
      </Link>
      <Link to={'/orders'} style={{textDecoration:"none"}}>
        <div className="sidebar-item icon">
          <img src={ordes_icon} alt="" />
          <p>Orders</p>
        </div>
      </Link>
    </div>
  )
}

export default Sidebar