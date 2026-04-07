// import React, { useContext, useState } from 'react'
// import axios from 'axios'
// import './CartItems.css'
// import { ShopeContext } from '../../Context/ShopeContext'
// import remove_icon from '../Assets/Frontend_Assets/cart_cross_icon.png'

// const CartItems = () => {
//     const { getTotalCartAmount, all_product, cartItems, removeFromCart, user } = useContext(ShopeContext)
//     const [loading, setLoading] = useState(false)

//     const handleCheckout = async () => {
//         if (!user) return alert('❌ Please login first to place an order!')

//         const products = all_product
//             .filter(p => cartItems[p.id] > 0)
//             .map(p => ({
//                 id: p.id,
//                 name: p.name,
//                 image: p.image,
//                 price: p.new_price,
//                 quantity: cartItems[p.id],
//                 totalPrice: p.new_price * cartItems[p.id]
//             }))

//         if (products.length === 0) return alert('🛒 Your cart is empty!')

//         const orderData = {
//             userId: user._id,
//             username: user.username,
//             email: user.email,
//             products,
//             totalAmount: getTotalCartAmount()
//         }

//         try {
//             setLoading(true)
//             const res = await axios.post('http://localhost:4000/createorder', orderData)
//             setLoading(false)

//             if (res.data.success) {
//                 alert('✅ Order placed successfully!')

//                 // ✅ Clear cart
//                 Object.keys(cartItems).forEach(id => removeFromCart(Number(id)))
//             } else {
//                 alert('❌ Failed to place order!')
//             }
//         } catch (err) {
//             console.error(err)
//             setLoading(false)
//             alert('❌ Server error!')
//         }
//     }

//     return (
//         <div className='cartitems'>
//             <div className="cartitems-format-main">
//                 <p>Products</p>
//                 <p>Title</p>
//                 <p>Price</p>
//                 <p>Quantity</p>
//                 <p>Total</p>
//                 <p>Remove</p>
//             </div>
//             <hr />
//             {all_product.map((e) => {
//                 if (cartItems[e.id] > 0) {
//                     return (
//                         <div key={e.id}>
//                             <div className="cartitems-format cartitems-format-main">
//                                 <img src={e.image} alt="" className='carticon-product-icon' />
//                                 <p>{e.name}</p>
//                                 <p>₹{e.new_price}</p>
//                                 <button className='cartitems-quantity'>{cartItems[e.id]}</button>
//                                 <p>₹{e.new_price * cartItems[e.id]}</p>
//                                 <img
//                                     className='cartitems-remove-icon'
//                                     src={remove_icon}
//                                     alt=""
//                                     onClick={() => {
//                                         if (window.confirm("🗑️ Do you really want to remove this item from cart?")) {
//                                             removeFromCart(e.id);
//                                             alert("❌ Item removed from cart!");
//                                         }
//                                     }}
//                                 />
//                             </div>
//                             <hr />
//                         </div>
//                     )
//                 }
//                 return null;
//             })}
//             <div className="cartitems-down">
//                 <div className="cartitems-total">
//                     <h1>Cart Totals</h1>
//                     <div>
//                         <div className="cartitems-total-item">
//                             <p>Subtotal</p>
//                             <p>₹{getTotalCartAmount()}</p>
//                         </div>
//                         <hr />
//                         <div className="cartitems-total-item">
//                             <p>Shipping Fee</p>
//                             <p>Free</p>
//                         </div>
//                         <hr />
//                         <div className="cartitems-total-item">
//                             <h3>Total</h3>
//                             <h3>₹{getTotalCartAmount()}</h3>
//                         </div>
//                     </div>
//                     <button onClick={handleCheckout} disabled={loading}>
//                         {loading ? 'Processing...' : 'PROCEED TO CHECKOUT'}
//                     </button>
//                 </div>
//                 <div className="cartitems-promocode">
//                     <p>If you have a promo code, Enter it here</p>
//                     <div className='cartitems-promobox'>
//                         <input type="text" placeholder='promocode' />
//                         <button>Submit</button>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default CartItems


import React, { useContext } from 'react';
import './CartItems.css';
import { ShopeContext } from '../../Context/ShopeContext';
import remove_icon from '../Assets/Frontend_Assets/cart_cross_icon.png';
import { useNavigate } from 'react-router-dom';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopeContext);
  const navigate = useNavigate();

  return (
    <div className="cartitems">
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="cartitems-format cartitems-format-main">
                <img src={e.image} alt={e.name} className="carticon-product-icon" />
                <p>{e.name}</p>
                <p>₹{e.new_price}</p>
                <button className="cartitems-quantity">{cartItems[e.id]}</button>
                <p>₹{e.new_price * cartItems[e.id]}</p>
                <img
                  className="cartitems-remove-icon"
                  src={remove_icon}
                  alt="Remove"
                  onClick={() => {
                    if (window.confirm("🗑️ Do you really want to remove this item from cart?")) {
                      removeFromCart(e.id);
                      alert("❌ Item removed from cart!");
                    }
                  }}
                />
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}

      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr />
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>₹{getTotalCartAmount()}</h3>
            </div>
          </div>

          {/* ✅ Just go to checkout page */}
          <button onClick={() => navigate("/CheckoutPage")}>PROCEED TO CHECKOUT</button>
        </div>

        <div className="cartitems-promocode">
          <p>If you have a promo code, Enter it here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder="Promo code" />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;

