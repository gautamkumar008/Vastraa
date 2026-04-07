import React, { useEffect, useState } from 'react'
import './Listproduct.css'
import cross_icon from '../../assets/cross_icon.png';

const Listproduct = () => {

  const [allproducts, setAllProducts] = useState([]);

  const fetchInfo = async () => {
    await fetch('http://localhost:4000/allproducts')
      .then((res) => res.json())
      .then((data) => { setAllProducts(data) })
  }

  useEffect(() => {
    fetchInfo();
  }, [])

  // ✅ New remove product function
  const removeProduct = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this product?");
    if (!confirmDelete) return;

    try {
      const res = await fetch('http://localhost:4000/removeproduct', {
        method: 'POST', // keep POST since your backend currently uses POST
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id })
      });

      const data = await res.json();
      if (data.success) {
        alert("Product deleted successfully!");
        // Update local state to remove product from UI
        setAllProducts(prev => prev.filter(product => product.id !== id));
      } else {
        alert("Failed to delete product!");
      }
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  }

  return (
    <div className='listproduct'>
      <h1>All Porducts List</h1>
      <div className="listproduct-fromat-main">
        <p>Products</p>
        <p>Title</p>
        <p>Old_Price</p>
        <p>New_Price</p>
        <p>Catrgory</p>
        <p>Remove</p>
      </div>
      <div className="listproduct-allproducts">
        <hr />
        {allproducts.map((product, index) => (
          <React.Fragment key={product.id || product._id || index}>
            <div className="listproduct-fromat-main listproduct-format">
              <img src={product.image} className="listproduct-product-icon" alt={product.name} />
              <p>{product.name}</p>
              <p>₹{product.old_price}</p>
              <p>₹{product.new_price}</p>
              <p>{product.category}</p>
              <img 
                className='listproduct-remove-icon' 
                src={cross_icon} 
                alt="remove" 
                onClick={() => removeProduct(product.id)} 
              />
            </div>
            <hr />
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
export default Listproduct