import React, { useContext } from "react";
import './RelatedProducts.css';
import { ShopeContext } from '../../Context/ShopeContext';
import Item from '../Items/Item';

const RelatedProducts = () => {
  const { all_product } = useContext(ShopeContext); // ✅ Get from context

  return (
    <div className="relatedproducts">
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproduct-item">
        {Array.isArray(all_product) && all_product.length > 0 ? (
          all_product.map((item, i) => (
            <Item
              key={item.id || i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
    </div>
  );
};

export default RelatedProducts;
