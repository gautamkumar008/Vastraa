import React, { useState } from 'react'
import './Addproduct.css'
import upload_aera from '../../assets/upload_area.svg'

const Addproduct = () => {

    const [image, setImage] = useState(false);
    const [productDetails, setProductDetails] = useState({
        name: "",
        image: "",
        category: "women",
        new_price: "",
        old_price: ""
    })

    const imageHandler = (e) => {
        setImage(e.target.files[0]);

    }

    const chnageHandler = (e) => {
        setProductDetails({ ...productDetails, [e.target.name]: e.target.value })
    }

    // const Add_Product = async () => {
    //     console.log(productDetails)
    //     let responseData;
    //     let product = productDetails;

    //     let formData = new FormData();
    //     formData.append('product', image);

    //     await fetch('http://localhost:4000/upload', {
    //         method: 'POST',
    //         headers: {
    //             Accept: 'application/json'
    //         },
    //         body: formData,
    //     }).then((resp) => resp.json()).then((data) => { responseData = data })

    //     if (responseData.success) {
    //         product.image = responseData.image_url;
    //         console.log(product)
    //     }
    // }

    const Add_Product = async () => {
        try {
            console.log(productDetails);

            // validate image selected
            if (!image) {
                alert("Please choose an image first.");
                return;
            }

            // 1) Upload image to /upload
            const formData = new FormData();
            formData.append('product', image);

            const uploadResp = await fetch('http://localhost:4000/upload', {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: formData,
            });

            const uploadData = await uploadResp.json();

            if (!uploadData || !uploadData.success) {
                alert('Image upload failed. See console for details.');
                console.error('uploadData', uploadData);
                return;
            }

            // 2) Prepare product object (ensure price fields are numbers)
            const productPayload = {
                ...productDetails,
                image: uploadData.image_url,
                new_price: Number(productDetails.new_price),
                old_price: Number(productDetails.old_price),
            };

            // 3) Send full product to /addproduct to save in MongoDB
            const addResp = await fetch('http://localhost:4000/addproduct', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productPayload),
            });

            const addData = await addResp.json();

            if (addData && addData.success) {
                alert('Product added to database ✅');
                // reset form state
                setProductDetails({
                    name: "",
                    image: "",
                    category: "women",
                    new_price: "",
                    old_price: ""
                });
                setImage(false);
            } else {
                alert('Failed to add product to database. Check server console.');
                console.error('addData', addData);
            }
        } catch (err) {
            console.error(err);
            alert('An error occurred. See console.');
        }
    };


    return (
        <div className='addproduct'>
            <div className="addproduct-itemfield">
                <p>Product title</p>
                <input value={productDetails.name} onChange={chnageHandler} type="text" name='name' placeholder='Type Here' />
            </div>
            <div className="addproduct-price">
                <div className="addproduct-itemfield">
                    <p>Price</p>
                    <input value={productDetails.old_price} onChange={chnageHandler} type="text" name='old_price' placeholder='Type Here' required />
                </div>
                <div className="addproduct-itemfield">
                    <p>Offer Price</p>
                    <input value={productDetails.new_price} onChange={chnageHandler} type="text" name='new_price' placeholder='Type Here' required />
                </div>
            </div>
            <div className="addproduct-itemfield">
                <p>Product_Category</p>
                <select value={productDetails.category} onChange={chnageHandler} name="category" className='add-product-selector'>
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="kid">Kids</option>
                </select>
            </div>
            <div className='addproduct-itemfield'>
                <label htmlFor="file-input">
                    <img src={image ? URL.createObjectURL(image) : upload_aera} className="addproduct-thumnail-img" alt="" />
                </label>
                <input onChange={imageHandler} type="file" name="image" id="file-input" hidden required />
            </div>
            <button onClick={Add_Product} className='addproduct-btn'>ADD</button>
        </div>
    )
}

export default Addproduct