import React, { useContext } from 'react'
import './CSS/ShopCategory.css'
import { ShopeContext } from '../Context/ShopeContext'
import Item from '../Components/Items/Item'

export const ShopCategory = (props) => {
  const {all_product} = useContext(ShopeContext);
  return (
    <div className="shop-category">
      <img className="Shopcategory-banner" src={props.banner} alt="" />
      <div className="shopcategory-products">
        {all_product.map((item,i)=>{
          if (props.category===item.category) {
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
          }else{
            return null;
          }
        })}
      </div>
    </div>
  )
}
