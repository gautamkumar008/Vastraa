import React, { useContext } from "react";
import './NewCollections.css';
import { Link } from 'react-router-dom';
import { ShopeContext } from '../../Context/ShopeContext';
import Item from '../Items/Item';

const NewCollections = () => {
  const { all_product } = useContext(ShopeContext);

  // console.log(all_product);

  // Limit to first 12 products
  const newCollection = (all_product || []).slice(0, 12);

  return (
    <div className="new-collections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {newCollection.length > 0 ? (
          newCollection.map((item) => (
            <Item
              key={item.id || item._id} // fallback if id not available
              id={item.id || item._id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))
        ) : (
          <p>Loading collections...</p>
        )}
      </div>
      <div className="explore-more">
        <Link to="/mens" className="explore-button">
          Explore More
        </Link>
      </div>
    </div>
  );
};

export default NewCollections;
