import React, { useContext } from 'react';
import './Popular.css';
import { Link } from 'react-router-dom';
import { ShopeContext } from '../../Context/ShopeContext';
import Item from '../Items/Item';

const Popular = () => {
  const { all_product } = useContext(ShopeContext);

  // Filter only women products
  const womenProducts = Array.isArray(all_product)
    ? all_product.filter(item => item.category?.toLowerCase() === 'women')
    : [];

  // Limit to first 8 products
  const popularProducts = womenProducts.slice(0, 4);

  return (
    <div className="popular">
      <h1>POPULAR IN WOMEN</h1>
      <hr />
      <div className="popular-item">
        {popularProducts.length > 0 ? (
          popularProducts.map((item, i) => (
            <Item
              key={item.id || item._id || i}
              id={item.id || item._id}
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
      {/* ✅ Explore More Button */}
      <div className="explore-more">
        <Link to="/womens" className="explore-button">
          Explore More
        </Link>
      </div>
    </div>
  );
};

export default Popular;
