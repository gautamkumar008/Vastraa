const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer"); 
const path = require("path");
const cors = require("cors");
const { type } = require("os");

app.use(express.json());
app.use(cors()); 

mongoose.connect("mongodb://localhost:27017/Ecommerce");


app.get("/", (req, res) => {
    res.send("Express App is Running");
});

//Multer storage engine
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, './upload/images');
    },
    filename: (req, file, cb) => {
        cb(
            null,
            `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
        );
    }
});

//Multer instance
const upload = multer({ storage: storage });

//Make /images a static route (to serve uploaded images)
app.use('/images', express.static('upload/images'));

//Upload endpoint
app.post("/upload", upload.single('product'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ success: 0, message: "No file uploaded" });
    }
    res.json({
        success: 1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    });
});

//MongoDB schema
const Product = mongoose.model("Product", {
    id: {
        type: Number,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    new_price: {
        type: Number,
        required: true,
    },
    old_price: {
        type: Number,
        required: true,
    },
    date: {
        type: Date,
        default: Date.now,
    },
    available: {
        type: Boolean,
        default: true,
    },
});


//Add product endpoint
app.post('/addproduct', async (req, res) => {
    let products = await Product.find({});
    let id;
    if (products.length > 0) {
        let last_product_array = products.slice(-1);
        let last_product = last_product_array[0];
        id = last_product.id + 1;
    }
    else {
        id = 1;
    }
    const product = new Product({
        id: id,
        name: req.body.name,
        image: req.body.image,
        category: req.body.category,
        new_price: req.body.new_price,
        old_price: req.body.old_price,
    });
    console.log(product);
    await product.save();
    console.log("saved");
    res.json({
        success: true,
        name: req.body.name,
    });
});

//api for deleting products
app.post('/removeproduct', async (req, res) => {
    await Product.findOneAndDelete({ id: req.body.id });
    console.log("removed")
    res.json({
        success: true,
        name: req.body.name,
    })
})

//api for gettting all rpoducts
app.get('/allproducts', async (req, res) => {
    let products = await Product.find({});
    console.log("all products fetch");
    res.send(products);
})

//scheam creation for user model
const Users = mongoose.model('Users', {
    name: {
        type: String,
        required: true, // User must enter their name
        trim: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    cartData: {
        type: Object,
    },
    date: {
        type: Date,
        default: Date.now
    },
    type: {
        type: String,
        default: "user",// default value
    },
});

//creating end point for registiong user
app.post('/signup', async (req, res) => {

    let check = await Users.findOne({ email: req.body.email });
    if (check) {
        return res.status(400).json({ success: false, error: "existing user found with seam email id or email address" })
    }
    let cart = {};
    for (let i = 0; i < 300; i++) {
        cart[i] = 0;
    }
    const user = new Users({
        name: req.body.name,
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        phone: req.body.phone,
        state: req.body.state,
        cartData: cart,
    });

    await user.save();

    const data = {
        user: {
            id: user.id
        }
    }

    const token = jwt.sign(data, 'secret_ecom');
    res.json({ success: true, token })

})


// Creating endpoint for user login 
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    let user = await Users.findOne({ email: email });
    if (!user) {
        return res.status(400).json({ success: false, error: "User not found with this email" });
    }

    if (user.password !== password) {
        return res.status(400).json({ success: false, error: "Incorrect password" });
    }

    // Create JWT token
    const data = {
        user: {
            id: user._id
        }
    };

    const token = jwt.sign(data, 'secret_ecom');

    // ✅ Send user info too
    res.json({
        success: true,
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email,
            username: user.username,
            phone: user.phone,
            state: user.state
        }
    });
});


// Get all users
app.get('/allusers', async (req, res) => {
    try {
        const users = await Users.find({});
        console.log("Fetched users from DB:", users); // 🔹
        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: "Server error" });
    }
});

// Remove a user
app.post('/removeuser', async (req, res) => {
    const { username } = req.body;
    try {
        const result = await Users.findOneAndDelete({ username: username });
        if (result) {
            res.json({ success: true, message: "User removed successfully" });
        } else {
            res.status(404).json({ success: false, message: "User not found" });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

// Update user details
app.get('/user/:id', async (req, res) => {  
    try { 
        const user = await Users.findById(req.params.id).select('-password'); 

        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        // Send the user data
        res.json(user); 
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});


// //Order Schema for display all  orders in admin 
// const Orders = mongoose.model('Orders', {
//     userId: { type: String, required: true },
//     username: { type: String, required: true },
//     email: { type: String, required: true },
//     products: [
//         {
//             id: Number,
//             name: String,
//             image: String,
//             price: Number,
//             quantity: Number,
//             totalPrice: Number
//         }
//     ],
//     totalAmount: { type: Number, required: true },
//     status: { type: String, default: 'Not Confirmed' }, // Not Confirmed / Confirmed
//     date: { type: Date, default: Date.now }
// });

// //Create Order Endpoint
// app.post('/createorder', async (req, res) => {
//   try {
//     const { userId, username, email, products, totalAmount } = req.body;

//     if (!products || products.length === 0) {
//       return res.status(400).json({ success: false, message: 'Cart is empty' });
//     }

//     const order = new Orders({
//       userId,
//       username,
//       email,
//       products,
//       totalAmount
//     });

//     await order.save();

//     // Optional: clear user's cart after order
//     await Users.updateOne({ _id: userId }, { $set: { cartData: {} } });

//     res.json({ success: true, message: 'Order placed successfully', order });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: 'Server error' });
//   }
// });


// //Get All Orders Endpoint
// app.get('/allorders', async (req, res) => {
//     try {
//         const orders = await Orders.find({}).sort({ date: -1 });
//         res.json(orders);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Server error' });
//     }
// });

// //Confirm Order Endpoint
// app.post('/confirmorder', async (req, res) => {
//     const { orderId } = req.body;
//     try {
//         const order = await Orders.findByIdAndUpdate(orderId, { status: 'Confirmed' }, { new: true });
//         if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
//         res.json({ success: true, message: 'Order confirmed', order });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ success: false, message: 'Server error' });
//     }
// });

//create order schema
const Orders = mongoose.model('Orders', {
    userId: { type: String, required: true },
    username: { type: String, required: true },
    email: { type: String, required: true },
    products: [
        { id: Number, name: String, image: String, price: Number, quantity: Number, totalPrice: Number }
    ],
    totalAmount: { type: Number, required: true },
    address: {
        name: String,
        street: String,
        city: String,
        state: String,
        postalCode: String,
        country: String,
        phone: String
    },
    status: { type: String, default: 'Not Confirmed' },
    date: { type: Date, default: Date.now }
});


app.post('/createorder', async (req, res) => {
    try {
        const { userId, username, email, products, totalAmount, address } = req.body;

        if (!products || products.length === 0) {
            return res.status(400).json({ success: false, message: "Cart is empty" });
        }

        if (!userId || !email) {
            return res.status(400).json({ success: false, message: "Missing user details" });
        }

        const order = new Orders({
            userId,
            username,
            email,
            products,
            totalAmount,
            address,
            date: new Date(),
        });

        await order.save();

        if (userId) {
            await Users.updateOne({ _id: userId }, { $set: { cartData: {} } });
        }

        res.json({ success: true, message: "Order placed successfully", order });
    } catch (err) {
        console.error("❌ Error creating order:", err.message);
        res.status(500).json({ success: false, message: err.message });
    }
});



app.get('/allorders', async (req, res) => {
    try {
        const orders = await Orders.find({}).sort({ date: -1 });
        res.json(orders);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

// Confirm Order Endpoint
app.post('/confirmorder', async (req, res) => {
    const { orderId } = req.body;

    try {
        // Find order by ID
        const order = await Orders.findById(orderId);

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        // Update order status
        order.status = "Confirmed";
        await order.save();

        res.json({
            success: true,
            message: "Order confirmed successfully",
            order,
        });
    } catch (err) {
        console.error("❌ Error confirming order:", err.message);
        res.status(500).json({
            success: false,
            message: "Server error while confirming order",
        });
    }
});


// Delete order endpoint
app.post('/removeorder', async (req, res) => {
    const { orderId } = req.body;
    try {
        const result = await Orders.findByIdAndDelete(orderId);
        if (!result) {
            return res.status(404).json({ success: false, message: 'Order not found' });
        }
        res.json({ success: true, message: 'Order deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Server error' });
    }
});



//Start server
app.listen(port, (error) => {
    if (!error) {
        console.log("Server running on port " + port);
        console.log("mongoDB is Connected");
    } else {
        console.log("Error : " + error);
    }
});
