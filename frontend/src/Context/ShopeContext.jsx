// export default ShopeContextProvider;
import React, { createContext, useState, useEffect } from "react";

export const ShopeContext = createContext(null);

// helper: create empty cart object from product list
const getDefaultCart = (products) => {
    const cart = {};
    products.forEach((product) => {
        // use product._id if Mongo or product.id if numeric
        cart[product.id] = 0;
    });
    return cart;
};

const ShopeContextProvider = (props) => {
    const [all_product, setAllProduct] = useState([]);
    const [cartItems, setCartItems] = useState({}); // ✅ start empty

    useEffect(() => {
        fetch("http://localhost:4000/allproducts")
            .then((res) => res.json())
            .then((data) => {
                setAllProduct(data);
                setCartItems(getDefaultCart(data)); // ✅ build cart keys from real ids
            })
            .catch((err) => console.error("Error fetching products:", err));
    }, []);

    // ✅ add to cart
    const addToCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: (prev[itemId] || 0) + 1,
        }));
    };

    // ✅ remove from cart
    const removeFromCart = (itemId) => {
        setCartItems((prev) => ({
            ...prev,
            [itemId]: Math.max((prev[itemId] || 0) - 1, 0),
        }));
    };

    const getTotalCartAmount = () => {
        let totalAmount = 0;

        for (const itemId in cartItems) {
            const quantity = Number(cartItems[itemId] || 0); // ✅ ensure number
            if (quantity > 0) {
                // find product by numeric id
                const itemInfo = all_product.find(
                    (product) => Number(product.id) === Number(itemId)
                );
                if (itemInfo) {
                    const price = Number(itemInfo.new_price || 0); // ✅ ensure number
                    totalAmount += price * quantity;
                }
            }
        }

        return totalAmount;
    };

    const getTotalCartItems = () => {
        return Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);
    };

    const contextValue = {
        getTotalCartItems,
        getTotalCartAmount,
        all_product,
        cartItems,
        addToCart,
        removeFromCart,
    };

    return (
        <ShopeContext.Provider value={contextValue}>
            {props.children}
        </ShopeContext.Provider>
    );
};

export default ShopeContextProvider;
