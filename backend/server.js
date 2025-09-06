const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path'); // This line is crucial to access 'path' functionality
const qrcode = require('qrcode'); 

// Initialize Express app
const app = express();
const port = 5001; 
 
// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/ecommerce')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('MongoDB connection error:', err));


  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'uploads/'); // Define your upload folder (ensure this folder exists)
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + path.extname(file.originalname)); // Ensures unique file name
    },
  });
  
  const upload = multer({ storage: storage });
  
  


// Schema and Models
const SellerSchema = new mongoose.Schema({
  name:{ type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const BuyerSchema = new mongoose.Schema({
  name:{ type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});


const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  address: String,
  photo: String, // New field to store image path
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Seller' },
});



const PurchaseSchema = new mongoose.Schema({
  productName: String,
  price: Number,
  buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Buyer' },
});

const OrderSchema = new mongoose.Schema(
  {
    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Buyer', required: true }, // Refers to the Buyer who placed the order
    products: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true },
      },
    ],
    status: { type: String, default: 'Pending' }, // e.g., Pending, Shipped, Delivered
    totalPrice: { type: Number, required: true },
    createdAt: { type: Date, default: Date.now },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields automatically
  }
);





// Models
const Seller = mongoose.model('Seller', SellerSchema);
const Buyer = mongoose.model('Buyer', BuyerSchema);
const Product = mongoose.model('Product', ProductSchema);
const Purchase = mongoose.model('Purchase', PurchaseSchema);
const Order = mongoose.model('Order', OrderSchema);

// Routes

// Seller Signup
app.post('/seller/signup', async (req, res) => {
  const {name, email, password } = req.body;
  
  try {
    const existingSeller = await Seller.findOne({ email });
    if (existingSeller) {
      return res.status(400).json({ message: 'Seller already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newSeller = new Seller({name, email, password: hashedPassword });
    await newSeller.save();
    
    res.status(201).json({ message: 'Seller created successfully', _id: newSeller._id });
  } catch (err) {
    res.status(500).json({ message: 'Error creating seller', error: err.message });
  }
});

// Seller Login
app.post('/seller/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const seller = await Seller.findOne({ email });
    if (!seller) {
      return res.status(400).json({ message: 'Seller not found' });
    }
    
    const isMatch = await bcrypt.compare(password, seller.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign({ id: seller._id }, 'secretKey', { expiresIn: '1h' });
    res.status(200).json({ message: 'Login successful', sellerId: seller._id, token });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in', error: err.message });
  }
});

// In your backend (server.js)


// Buyer Signup
app.post('/buyer/signup', async (req, res) => {
  const { name,email, password } = req.body;

  try {
    const existingBuyer = await Buyer.findOne({ email });
    if (existingBuyer) {
      return res.status(400).json({ message: 'Buyer already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newBuyer = new Buyer({ name,email, password: hashedPassword });
    await newBuyer.save();

    res.status(201).json({ message: 'Buyer created successfully', _id: newBuyer._id });
  } catch (err) {
    res.status(500).json({ message: 'Error creating buyer', error: err.message });
  }
});

// Buyer Login
app.post('/buyer/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const buyer = await Buyer.findOne({ email });
    if (!buyer) {
      return res.status(400).json({ message: 'Buyer not found' });
    }

    const isMatch = await bcrypt.compare(password, buyer.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: buyer._id }, 'secretKey', { expiresIn: '1h' });
    res.status(200).json({ message: 'Login successful', buyerId: buyer._id, token });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in', error: err.message });
  }
});
app.get('/api/buyer/:id', async (req, res) => {
  const buyerId = req.params.id;

  try {
    const buyer = await Buyer.findById(buyerId);
    console.log(buyer)
    if (buyer) {
      res.json({ name: buyer.name });
    } else {
      res.status(404).json({ error: 'Buyer not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/products', async (req, res) => {
    try {
      // Fetch all products from the database
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ message: 'Error fetching products', error: err });
    }
  });
  
// Fetch Products by Seller ID
app.get('/products/seller/:sellerId', async (req, res) => {
  const { sellerId } = req.params;

  try {
    const products = await Product.find({ sellerId });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching products', error: err.message });
  }
});

// Fetch Purchases by Buyer ID
app.get('/purchases/buyer/:buyerId', async (req, res) => {
  const { buyerId } = req.params;

  try {
    const purchases = await Purchase.find({ buyerId }).populate('productName');
    res.status(200).json(purchases);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching purchases', error: err.message });
  }
});

// Add Product (Seller)
// app.post('/product/add', async (req, res) => {
//   const { name, price, description,Address,sellerId} = req.body;

//   try {
//     const newProduct = new Product({ name, price, description,Address,sellerId });
//     await newProduct.save();
//     res.status(201).json({ message: 'Product added successfully', product: newProduct });
//   } catch (err) {
//     res.status(500).json({ message: 'Error adding product', error: err.message });
//   }
// });

app.post('/product/add', upload.single('photo'), async (req, res) => {
  const { name, price, description, address, sellerId } = req.body;

  // Get the photo file path from the multer upload
  const photo = req.file ? `/uploads/${req.file.filename}` : null; // If photo is uploaded, save its path

  try {
    const newProduct = new Product({
      name,
      price,
      description,
      address,
      sellerId,
      photo, // Save the photo path
    });
    
    await newProduct.save();
    res.status(201).json({ message: 'Product added successfully', product: newProduct });
  } catch (err) {
    res.status(500).json({ message: 'Error adding product', error: err.message });
  }
});

// Make sure the 'uploads' folder is publicly accessible (in your static folder)
app.use('/uploads', express.static('uploads'));


// Create Purchase (Buyer)
app.post('/purchase/create', async (req, res) => {
  const { productName, price, buyerId } = req.body;

  try {
    const newPurchase = new Purchase({ productName, price, buyerId });
    await newPurchase.save();
    res.status(201).json({ message: 'Purchase successful', purchase: newPurchase });
  } catch (err) {
    res.status(500).json({ message: 'Error creating purchase', error: err.message });
  }
});




// Example backend route to fetch product purchase count for the seller
// app.get('/seller/:sellerId/product-sales', async (req, res) => {
//   const { sellerId } = req.params;
//   try {
//     // Assuming Product has a 'sellerId' field and Order has 'products' with product references
//     const products = await Product.find({ sellerId });

//     const productSales = await Promise.all(
//       products.map(async (product) => {
//         const salesCount = await Order.countDocuments({
//           'products.productId': product._id, // Assuming the Order has a field 'products' which contains product references
//         });
//         return { product, salesCount };
//       })
//     );
//     res.json(productSales);
//   } catch (err) {
//     res.status(500).json({ message: 'Error fetching product sales' });
//   }
// });
app.get('/seller/:sellerId/product-sales', async (req, res) => {
  const { sellerId } = req.params;
  try {
    // Assuming Product has a 'sellerId' field and Order has 'products' with product references
    const products = await Product.find({ sellerId });

    // Initialize total earnings
    let totalEarnings = 0;

    const productSales = await Promise.all(
      products.map(async (product) => {
        const salesCount = await Order.countDocuments({
          'products.productId': product._id, // Assuming the Order has a field 'products' which contains product references
        });

        // Calculate earnings for the product (salesCount * product price)
        const earnings = salesCount * product.price;

        // Add product earnings to total earnings
        totalEarnings += earnings;

        return { 
          product, 
          salesCount,
          earnings // Return the calculated earnings for the product
        };
      })
    );

    // Return product sales and total earnings
    res.json({
      productSales,
      totalEarnings // Include total earnings in the response
    });

  } catch (err) {
    res.status(500).json({ message: 'Error fetching product sales' });
  }
});


// Example backend route to fetch orders by buyerId
app.get('/orders/:buyerId', async (req, res) => {
  const { buyerId } = req.params;
  try {
    const orders = await Order.find({ buyerId }).populate('products'); // Assuming Order has 'products' as an array of references to Product
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching orders' });
  }
});

app.post('/orders', async (req, res) => {
  try {
    const { buyerId, products, totalPrice } = req.body;

    if (!buyerId || !products || !totalPrice) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Create a new order
    const newOrder = new Order({
      buyerId,
      products,
      totalPrice,
    });

    await newOrder.save();
    res.status(201).json(newOrder); // Return the created order
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating order' });
  }
});


app.post('/generate-qr', async (req, res) => {
  const { amount, orderId } = req.body;

  if (!amount || !orderId) {
    return res.status(400).json({ error: 'Amount and Order ID are required' });
  }

  try {
    // Example UPI payment URL for Google Pay (corrected)
    const upiPaymentUrl = `upi://pay?pa=vinnureddy2005@oksbi&pn=Vinnu+Reddy&tid=u12345&tr=txn12345&tn=Payment+for+Order+${orderId}&am=${amount}&cu=INR`;

    // Generate the QR code containing the UPI payment URL
    qrcode.toDataURL(upiPaymentUrl, (err, qrCodeUrl) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to generate QR code' });
      }
      console.log("succesfull")
      return res.json({ qrCodeUrl });
    });
  } catch (err) {
    console.error('Error generating QR:', err);
    res.status(500).json({ error: 'Error generating UPI QR code' });
  }
});


app.get('/product/:productId/sales', async (req, res) => {
  const { productId } = req.params;

  try {
    // Fetch all orders that contain the specified productId
    const orders = await Order.find({ 'products.productId': productId })
      .select('createdAt products')
      .populate('products.productId', 'name');

    // Initialize an array to hold the sales data
    const salesData = [];

    // Iterate through the orders to calculate the sales count for this product
    orders.forEach((order) => {
      order.products.forEach((product) => {
        if (product.productId.toString() === productId) {
          // Add sale data with quantity sold and the sale date
          salesData.push({
            date: order.createdAt,
            quantity: product.quantity,
          });
        }
      });
    });

    // Return the sales data for the product
    return res.json(salesData);
  } catch (err) {
    console.error('Error fetching product sales data:', err);
    return res.status(500).json({ message: 'Error fetching product sales data' });
  }
});
// Server startup
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
