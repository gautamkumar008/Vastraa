import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../Assets/Frontend_Assets/star_icon.png'
import star_dull_icon from '../Assets/Frontend_Assets/star_dull_icon.png'
import { ShopeContext } from '../../Context/ShopeContext'
const ProductDisplay = (props) => {

    const {product} = props;
    const {addToCart} = useContext(ShopeContext);

  return (
    <div className="productdisplay">
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
                <img src={product.image} alt="" />
            </div>
            <div className="productdisplay-img">
                <img className='productdisplay-main-img' src={product.image} alt="" />
            </div>
        </div>
        <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className="productdisplay-right-stars">
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_icon} alt="" />
                <img src={star_dull_icon} alt="" />
                <p>(122)</p>
            </div>
            <div className="productdisplay-right-prices">
                <div className="productdisplay-right-price-old">₹{product.old_price}</div>
                <div className="productdisplay-right-price-new">₹{product.new_price}</div>
            </div>
            <div className="productdisplay-right-description">
               From timeless everyday essentials like t-shirts, jeans, and jackets to elegant dresses, stylish tops, cozy hoodies, and festive ethnic wear—each piece is thoughtfully designed with quality fabrics, flattering fits, and modern aesthetics. Our collection combines function with fashion to offer outfits that not only look good but feel great.
            </div>
            <div className="productdisplay-right-size">
                <h1>Select Size</h1>
                <div className="productdisplay-right-sizes">
                    <div className="size-box">S</div>
                    <div className="size-box">M</div>
                    <div className="size-box">L</div>
                    <div className="size-box">XL</div>
                    <div className="size-box">XXL</div>
                </div>
            </div>
            <button onClick={()=>{addToCart(product.id);alert("✅ Item added into cart!");}}>ADD TO CART</button>
            <p className="productdisplay-right-category"><span>Cetegory : </span>Women , T-Shirt, Crop Top</p>
            <p className="productdisplay-right-category"><span>Tags : </span>Morden , Latest</p>
        </div>
    </div>
  )
}

export default ProductDisplay