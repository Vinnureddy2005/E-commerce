

// import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';

// const SellerDashboard = () => {
//   const location = useLocation();
//   const { sellerId } = location.state || {}; // Get sellerId from the state

//   const [products, setProducts] = useState([]);
//   const [productSales, setProductSales] = useState([]);
//   const [message, setMessage] = useState('');
//   const [productName, setProductName] = useState('');
//   const [productPrice, setProductPrice] = useState('');
//   const [productAddress, setProductAddress] = useState('');
//   const [productDescription, setProductDescription] = useState('');
//   const [productPhoto, setProductPhoto] = useState(null); // State for storing the selected photo

//   console.log("seller id", sellerId);

//   // Fetch products and product sales when the page loads or sellerId changes
//   useEffect(() => {
//     if (sellerId) {
//       fetchProducts();
//       fetchProductSales();
//     }
//   }, [sellerId]);

//   // Fetch products
//   const fetchProducts = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/products/seller/${sellerId}`);
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       setMessage('Error fetching products');
//     }
//   };

//   // Fetch sales data for products
//   const fetchProductSales = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/seller/${sellerId}/product-sales`);
//       const data = await res.json();
//       setProductSales(data);
//     } catch (err) {
//       setMessage('Error fetching product sales');
//     }
//   };

//   const addProduct = async (e) => {
//     e.preventDefault();
//     if (!productName || !productPrice) {
//       setMessage('Please fill out all required fields');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', productName);
//     formData.append('price', parseFloat(productPrice));
//     formData.append('description', productDescription);
//     formData.append('address', productAddress);
//     formData.append('sellerId', sellerId);
//     if (productPhoto) {
//       formData.append('photo', productPhoto); // Append photo if selected
//     }

//     try {
//       const res = await fetch('http://localhost:5001/product/add', {
//         method: 'POST',
//         body: formData, // Send form data with the photo
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setMessage('Product added successfully!');
//         fetchProducts(); // Refresh the product list
//       } else {
//         setMessage(data.message || 'Error adding product');
//       }
//     } catch (err) {
//       setMessage('Error adding product');
//       console.error('Error:', err);
//     }
//   };

//   return (
//     <div>
//       <h2>Seller Dashboard</h2>
//       {message && <p>{message}</p>}
//       <h3>Add New Product</h3>
//       <form onSubmit={addProduct}>
//         <div>
//           <label>Product Name:</label>
//           <input
//             type="text"
//             value={productName}
//             onChange={(e) => setProductName(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Product Price:</label>
//           <input
//             type="number"
//             value={productPrice}
//             onChange={(e) => setProductPrice(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Description:</label>
//           <input
//             type="text"
//             value={productDescription}
//             onChange={(e) => setProductDescription(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Address:</label>
//           <input
//             type="text"
//             value={productAddress}
//             onChange={(e) => setProductAddress(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Product Photo:</label>
//           <input
//             type="file"
//             onChange={(e) => setProductPhoto(e.target.files[0])}
//           />
//         </div>
//         <button type="submit">Add Product</button>
//       </form>

//       <h3>Your Products</h3>
//       {products.length === 0 ? (
//         <p>No products available</p>
//       ) : (
//         <ul>
//           {products.map((product) => (
//             <li key={product._id}>
//               {product.name} - ${product.price}
//               {product.photo && <img src={`http://localhost:5001${product.photo}`} alt={product.name} width="100" />}
//             </li>
//           ))}
//         </ul>
//       )}

//       <h3>Product Sales</h3>
//       {productSales.length === 0 ? (
//         <p>No sales data available</p>
//       ) : (
//         <ul>
//           {productSales.map(({ product, salesCount }) => (
//             <li key={product._id}>
//               {product.name} - {salesCount} sold
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default SellerDashboard;


// import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import './SellerDashboard.css'; // Separate CSS file for styling

// const SellerDashboard = () => {
//   const location = useLocation();
//   const { sellerId } = location.state || {};

//   const [products, setProducts] = useState([]);
//   const [productSales, setProductSales] = useState([]);
//   const [message, setMessage] = useState('');
//   const [productName, setProductName] = useState('');
//   const [productPrice, setProductPrice] = useState('');
//   const [productAddress, setProductAddress] = useState('');
//   const [productDescription, setProductDescription] = useState('');
//   const [productPhoto, setProductPhoto] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null); // For the modal
//   const [isModalOpen, setIsModalOpen] = useState(false); // Modal visibility

//   useEffect(() => {
//     if (sellerId) {
//       fetchProducts();
//       fetchProductSales();
//     }
//   }, [sellerId]);

//   const fetchProducts = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/products/seller/${sellerId}`);
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       setMessage('Error fetching products');
//     }
//   };

//   const fetchProductSales = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/seller/${sellerId}/product-sales`);
//       const data = await res.json();
//       setProductSales(data);
//     } catch (err) {
//       setMessage('Error fetching product sales');
//     }
//   };

//   const addProduct = async (e) => {
//     e.preventDefault();
//     if (!productName || !productPrice) {
//       setMessage('Please fill out all required fields');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', productName);
//     formData.append('price', parseFloat(productPrice));
//     formData.append('description', productDescription);
//     formData.append('address', productAddress);
//     formData.append('sellerId', sellerId);
//     if (productPhoto) {
//       formData.append('photo', productPhoto);
//     }

//     try {
//       const res = await fetch('http://localhost:5001/product/add', {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setMessage('Product added successfully!');
//         fetchProducts();
//         setShowModal(false); // Close modal after adding product
//       } else {
//         setMessage(data.message || 'Error adding product');
//       }
//     } catch (err) {
//       setMessage('Error adding product');
//       console.error('Error:', err);
//     }
//   };


//   const openModal = (product) => {
//     setSelectedProduct(product);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setSelectedProduct(null);
//     setIsModalOpen(false);
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="header">
//         <h1 className="dashboard-title">Seller Dashboard</h1>
//         <p className="subheading">Manage your products and track your sales</p>
//       </div>

//       {message && <div className="alert">{message}</div>}

//       <div className="main-content">
//         <div className="product-section">
//           <h2 className="section-title">Your Products</h2>
//           {products.length === 0 ? (
//             <p className="no-products">You haven't added any products yet.</p>
//           ) : (
//             <div className="product-cards">
//               {products.map((product) => (
//                 <div key={product._id} className="product-card">
//                   <div className="product-card-image">
//                     <img
//                       src={`http://localhost:5001${product.photo}`}
//                       alt={product.name}
//                       className="product-image"
//                     />
//                   </div>
//                   <div className="product-card-details">
//                     <h4 className="product-name">{product.name}</h4>
//                     <p className="product-price">${product.price}</p>
//                     <button
//                 onClick={() => openModal(product)}
//                 style={{
//                   padding: '10px',
//                   backgroundColor: '#007BFF',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '5px',
//                   cursor: 'pointer',
//                   marginBottom: '10px',
//                 }}
//               >
//                 See More
//               </button>
                    
//                   </div>
//                   {isModalOpen && selectedProduct && (
//         <div
//           style={{
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             width: '100%',
//             height: '100%',
//             backgroundColor: 'rgba(0, 0, 0, 0.5)',
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             zIndex: 1000,
//           }}
//           onClick={closeModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             style={{
//               backgroundColor: '#fff',
//               padding: '20px',
//               borderRadius: '8px',
//               width: '400px',
//               maxWidth: '90%',
//             }}
//           >
//             <h3>{selectedProduct.name}</h3>
//             {selectedProduct.photo && (
//               <img
//                 src={`http://localhost:5001${selectedProduct.photo}`}
//                 alt={selectedProduct.name || 'Product Image'}
//                 style={{
//                   width: '100%',
//                   height: 'auto',
//                   borderRadius: '8px',
//                   marginBottom: '10px',
//                 }}
//               />
//             )}
//             <p><b>Price:</b> ${selectedProduct.price}</p>
//             <p><b>About:</b>{selectedProduct.description || 'No description available.'}</p>
//             <p><b>Seller Address:</b>{selectedProduct.address|| "not mentioned"}</p>
//             <button
//               onClick={closeModal}
//               style={{
//                 padding: '10px',
//                 backgroundColor: '#FF0000',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '5px',
//                 cursor: 'pointer',
//                 marginTop: '10px',
//               }}
//             >
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="sales-section">
//           <h2 className="section-title">Product Sales</h2>
//           {productSales.length === 0 ? (
//             <p className="no-sales">No sales data available</p>
//           ) : (
//             <div className="sales-cards">
//               {productSales.map(({ product, salesCount }) => (
//                 <div key={product._id} className="sales-card">
//                   <h4 className="sales-product-name">{product.name}</h4>
//                   <p className="sales-count">{salesCount} sold</p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Floating Action Button */}
//       <div className="floating-action-btn">
//         <button onClick={() => setShowModal(true)} className="btn-add-product">+</button>
//       </div>

//       {/* Modal for Adding Product */}
//       {showModal && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <h3 className="modal-title">Add New Product</h3>
//             <form onSubmit={addProduct} className="product-form">
//               <input
//                 type="text"
//                 placeholder="Product Name"
//                 value={productName}
//                 onChange={(e) => setProductName(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="number"
//                 placeholder="Product Price"
//                 value={productPrice}
//                 onChange={(e) => setProductPrice(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="text"
//                 placeholder="Product Description"
//                 value={productDescription}
//                 onChange={(e) => setProductDescription(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="text"
//                 placeholder="Product Address"
//                 value={productAddress}
//                 onChange={(e) => setProductAddress(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="file"
//                 onChange={(e) => setProductPhoto(e.target.files[0])}
//                 className="form-input"
//               />
//               <button type="submit" className="btn-submit">Add Product</button>
//             </form>
//             <button className="close-btn" onClick={() => setShowModal(false)}>X</button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SellerDashboard;

// import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import './SellerDashboard.css';

// const SellerDashboard = () => {
//   const location = useLocation();
//   const { sellerId } = location.state || {};

//   const [products, setProducts] = useState([]);
//   const [productSales, setProductSales] = useState([]);
//   const [message, setMessage] = useState('');
//   const [productName, setProductName] = useState('');
//   const [productPrice, setProductPrice] = useState('');
//   const [productAddress, setProductAddress] = useState('');
//   const [productDescription, setProductDescription] = useState('');
//   const [productPhoto, setProductPhoto] = useState(null);
//   const [showAddProductModal, setShowAddProductModal] = useState(false); // State for Add Product Modal
//   const [selectedProduct, setSelectedProduct] = useState(null); // For the "See More" Modal
//   const [showProductDetailsModal, setShowProductDetailsModal] = useState(false); // State for Product Details Modal

//   useEffect(() => {
//     if (sellerId) {
//       fetchProducts();
//       fetchProductSales();
//     }
//   }, [sellerId]);

//   const fetchProducts = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/products/seller/${sellerId}`);
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       setMessage('Error fetching products');
//     }
//   };

//   const fetchProductSales = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/seller/${sellerId}/product-sales`);
//       const data = await res.json();
//       setProductSales(data);
//     } catch (err) {
//       setMessage('Error fetching product sales');
//     }
//   };

//   const addProduct = async (e) => {
//     e.preventDefault();
//     if (!productName || !productPrice) {
//       setMessage('Please fill out all required fields');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', productName);
//     formData.append('price', parseFloat(productPrice));
//     formData.append('description', productDescription);
//     formData.append('address', productAddress);
//     formData.append('sellerId', sellerId);
//     if (productPhoto) {
//       formData.append('photo', productPhoto);
//     }

//     try {
//       const res = await fetch('http://localhost:5001/product/add', {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setMessage('Product added successfully!');
//         fetchProducts();
//         setShowAddProductModal(false); // Close Add Product Modal after adding product
//       } else {
//         setMessage(data.message || 'Error adding product');
//       }
//     } catch (err) {
//       setMessage('Error adding product');
//       console.error('Error:', err);
//     }
//   };

//   const openProductDetailsModal = (product) => {
//     setSelectedProduct(product);
//     setShowProductDetailsModal(true);
//   };

//   const closeProductDetailsModal = () => {
//     setSelectedProduct(null);
//     setShowProductDetailsModal(false);
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="header">
//         <h1 className="dashboard-title">Seller Dashboard</h1>
//         <p className="subheading">Manage your products and track your sales</p>
//       </div>

//       {message && <div className="alert">{message}</div>}

//       <div className="main-content">
//         <div className="product-section">
//           <h2 className="section-title">Your Products</h2>
//           {products.length === 0 ? (
//             <p className="no-products">You haven't added any products yet.</p>
//           ) : (
//             <div className="product-cards">
//               {products.map((product) => (
//                 <div key={product._id} className="product-card">
//                   <div className="product-card-image">
//                     <img
//                       src={`http://localhost:5001${product.photo}`}
//                       alt={product.name}
//                       className="product-image"
//                     />
//                   </div>
//                   <div className="product-card-details">
//                     <h4 className="product-name">{product.name}</h4>
//                     <p className="product-price">${product.price}</p>
//                     <button
//                       onClick={() => openProductDetailsModal(product)}
//                       className="view-more-btn"
//                     >
//                       See More
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="sales-section">
//           <h2 className="section-title">Product Sales</h2>
//           {productSales.length === 0 ? (
//             <p className="no-sales">No sales data available</p>
//           ) : (
//             <div className="sales-cards">
//               {productSales.map(({ product, salesCount }) => (
//                 <div key={product._id} className="sales-card">
//                   <h4 className="sales-product-name">{product.name}</h4>
//                   <p className="sales-count">{salesCount} sold</p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Floating Action Button */}
//       <div className="floating-action-btn">
//         <button onClick={() => setShowAddProductModal(true)} className="btn-add-product">+</button>
//       </div>

//       {/* Modal for Adding Product */}
//       {showAddProductModal && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <h3 className="modal-title">Add New Product</h3>
//             <form onSubmit={addProduct} className="product-form">
//               <input
//                 type="text"
//                 placeholder="Product Name"
//                 value={productName}
//                 onChange={(e) => setProductName(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="number"
//                 placeholder="Product Price"
//                 value={productPrice}
//                 onChange={(e) => setProductPrice(e.target.value)}
//                 className="form-input"
//               />
//               <textarea
//                 placeholder="Product Description"
//                 value={productDescription}
//                 onChange={(e) => setProductDescription(e.target.value)}
//                 className="form-textarea"
//                 rows="4"
//                 cols="50"
//               />

//               <input
//                 type="text"
//                 placeholder="Product Address"
//                 value={productAddress}
//                 onChange={(e) => setProductAddress(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="file"
//                 onChange={(e) => setProductPhoto(e.target.files[0])}
//                 className="form-input"
//               />
//               <button type="submit" className="btn-submit">Add Product</button>
//             </form>
//             <button className="close-btn" onClick={() => setShowAddProductModal(false)}>X</button>
//           </div>
//         </div>
//       )}

//       {/* Modal for Product Details */}
//       {showProductDetailsModal && selectedProduct && (
//         <div
//           className="product-details-modal-overlay"
//           onClick={closeProductDetailsModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="product-details-modal-content"
//           >
//             <h3>{selectedProduct.name}</h3>
//             {selectedProduct.photo && (
//               <img
//                 src={`http://localhost:5001${selectedProduct.photo}`}
//                 style={{
//                   width: '100%',
//                   height: 'auto',
//                   borderRadius: '8px',
//                   marginBottom: '10px',
//                 }}
//                 alt={selectedProduct.name}
//                 className="product-details-image"
//               />
//             )}
//             <p><b>Price:</b> ${selectedProduct.price}</p>
//             <p><b>About:</b> {selectedProduct.description || 'No description available.'}</p>
//             <p><b>Seller Address:</b> {selectedProduct.address || 'Not mentioned'}</p>
//             <button onClick={closeProductDetailsModal} className="btn-close">
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SellerDashboard;

// import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import './SellerDashboard.css';

// const SellerDashboard = () => {
//   const location = useLocation();
//   const { sellerId } = location.state || {};

//   const [products, setProducts] = useState([]);
//   const [productSales, setProductSales] = useState([]);
//   const[earnings,setEarnings]=useState([])
//   const [message, setMessage] = useState('');
//   const [productName, setProductName] = useState('');
//   const [productPrice, setProductPrice] = useState('');
//   const [productAddress, setProductAddress] = useState('');
//   const [productDescription, setProductDescription] = useState('');
//   const [productPhoto, setProductPhoto] = useState(null);
//   const [showAddProductModal, setShowAddProductModal] = useState(false); // State for Add Product Modal
//   const [selectedProduct, setSelectedProduct] = useState(null); // For the "See More" Modal
//   const [showProductDetailsModal, setShowProductDetailsModal] = useState(false); // State for Product Details Modal

//   useEffect(() => {
//     if (sellerId) {
//       fetchProducts();
//       fetchProductSales();
//     }
//   }, [sellerId]);

//   const fetchProducts = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/products/seller/${sellerId}`);
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       setMessage('Error fetching products');
//     }
//   };

//   const fetchProductSales = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/seller/${sellerId}/product-sales`);
//       const data = await res.json();
//       setProductSales(data);
//       setEarnings(data.earnings)
//     } catch (err) {
//       setMessage('Error fetching product sales');
//     }
//   };

//   const addProduct = async (e) => {
//     e.preventDefault();
//     if (!productName || !productPrice) {
//       setMessage('Please fill out all required fields');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', productName);
//     formData.append('price', parseFloat(productPrice));
//     formData.append('description', productDescription);
//     formData.append('address', productAddress);
//     formData.append('sellerId', sellerId);
//     if (productPhoto) {
//       formData.append('photo', productPhoto);
//     }

//     try {
//       const res = await fetch('http://localhost:5001/product/add', {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setMessage('Product added successfully!');
//         fetchProducts();
//         setShowAddProductModal(false); // Close Add Product Modal after adding product
//       } else {
//         setMessage(data.message || 'Error adding product');
//       }
//     } catch (err) {
//       setMessage('Error adding product');
//       console.error('Error:', err);
//     }
//   };

//   const openProductDetailsModal = (product) => {
//     setSelectedProduct(product);
//     setShowProductDetailsModal(true);
//   };

//   const closeProductDetailsModal = () => {
//     setSelectedProduct(null);
//     setShowProductDetailsModal(false);
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="header">
//         <h1 className="dashboard-title">Seller Dashboard</h1>
//         <p className="subheading">Manage your products and track your sales</p>
//       </div>

//       {message && <div className="alert">{message}</div>}

//       <div className="main-content">
//         <div className="product-section">
//           <h2 className="section-title">Your Products</h2>
//           {products.length === 0 ? (
//             <p className="no-products">You haven't added any products yet.</p>
//           ) : (
//             <div className="product-cards">
//               {products.map((product) => (
//                 <div key={product._id} className="product-card">
//                   <div className="product-card-image">
//                     <img
//                       src={`http://localhost:5001${product.photo}`}
//                       alt={product.name}
//                       className="product-image"
//                     />
//                   </div>
//                   <div className="product-card-details">
//                     <h4 className="product-name">{product.name}</h4>
//                     <p className="product-price">${product.price}</p>
//                     <button
//                       onClick={() => openProductDetailsModal(product)}
//                       className="view-more-btn"
//                     >
//                       See More
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="sales-section">
//           <h2 className="section-title">Product Sales</h2>
//           {productSales.length === 0 ? (
//             <p className="no-sales">No sales data available</p>
//           ) : (
//             <div className="sales-cards">
//               {productSales.map(({ product, salesCount ,earnings }) => (
//                 <div key={product._id} className="sales-card">
//                   <h4 className="sales-product-name">{product.name}</h4>
//                   <p className="sales-count">{salesCount} sold</p>
//                   <p>Earnings: {earnings}</p>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Floating Action Button */}
//       <div className="floating-action-btn">
//         <button onClick={() => setShowAddProductModal(true)} className="btn-add-product">+</button>
//       </div>

//       {/* Modal for Adding Product */}
//       {showAddProductModal && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <h3 className="modal-title">Add New Product</h3>
//             <form onSubmit={addProduct} className="product-form">
//               <input
//                 type="text"
//                 placeholder="Product Name"
//                 value={productName}
//                 onChange={(e) => setProductName(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="number"
//                 placeholder="Product Price"
//                 value={productPrice}
//                 onChange={(e) => setProductPrice(e.target.value)}
//                 className="form-input"
//               />
//               <textarea
//                 placeholder="Product Description"
//                 value={productDescription}
//                 onChange={(e) => setProductDescription(e.target.value)}
//                 className="form-textarea"
//                 rows="4"
//                 cols="50"
//               />

//               <input
//                 type="text"
//                 placeholder="Product Address"
//                 value={productAddress}
//                 onChange={(e) => setProductAddress(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="file"
//                 onChange={(e) => setProductPhoto(e.target.files[0])}
//                 className="form-input"
//               />
//               <button type="submit" className="btn-submit">Add Product</button>
//             </form>
//             <button className="close-btn" onClick={() => setShowAddProductModal(false)}>X</button>
//           </div>
//         </div>
//       )}

//       {/* Modal for Product Details */}
//       {showProductDetailsModal && selectedProduct && (
//         <div
//           className="product-details-modal-overlay"
//           onClick={closeProductDetailsModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="product-details-modal-content"
//           >
//             <h3>{selectedProduct.name}</h3>
//             {selectedProduct.photo && (
//               <img
//                 src={`http://localhost:5001${selectedProduct.photo}`}
//                 style={{
//                   width: '100%',
//                   height: 'auto',
//                   borderRadius: '8px',
//                   marginBottom: '10px',
//                 }}
//                 alt={selectedProduct.name}
//                 className="product-details-image"
//               />
//             )}
//             <p><b>Price:</b> ${selectedProduct.price}</p>
//             <p><b>About:</b> {selectedProduct.description || 'No description available.'}</p>
//             <p><b>Seller Address:</b> {selectedProduct.address || 'Not mentioned'}</p>
//             <button onClick={closeProductDetailsModal} className="btn-close">
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SellerDashboard;

// import React, { useEffect, useState } from 'react';
// import { useLocation } from 'react-router-dom';
// import './SellerDashboard.css';

// const SellerDashboard = () => {
//   const location = useLocation();
//   const { sellerId } = location.state || {};

//   const [products, setProducts] = useState([]);
//   const [productSales, setProductSales] = useState([]);
//   const [earnings, setEarnings] = useState(0); // For total earnings
//   const [message, setMessage] = useState('');
//   const [productName, setProductName] = useState('');
//   const [productPrice, setProductPrice] = useState('');
//   const [productAddress, setProductAddress] = useState('');
//   const [productDescription, setProductDescription] = useState('');
//   const [productPhoto, setProductPhoto] = useState(null);
//   const [showAddProductModal, setShowAddProductModal] = useState(false); // State for Add Product Modal
//   const [selectedProduct, setSelectedProduct] = useState(null); // For the "See More" Modal
//   const [showProductDetailsModal, setShowProductDetailsModal] = useState(false); // State for Product Details Modal

//   useEffect(() => {
//     if (sellerId) {
//       fetchProducts();
//       fetchProductSales();
//     }
//   }, [sellerId]);

//   const fetchProducts = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/products/seller/${sellerId}`);
//       const data = await res.json();
//       setProducts(data);
//     } catch (err) {
//       setMessage('Error fetching products');
//     }
//   };

//   const fetchProductSales = async () => {
//     try {
//       const res = await fetch(`http://localhost:5001/seller/${sellerId}/product-sales`);
//       const data = await res.json();
//       setProductSales(data.productSales); // Assuming data contains productSales array
//       setEarnings(data.totalEarnings); // Assuming totalEarnings is returned
//     } catch (err) {
//       setMessage('Error fetching product sales');
//     }
//   };

//   const addProduct = async (e) => {
//     e.preventDefault();
//     if (!productName || !productPrice) {
//       setMessage('Please fill out all required fields');
//       return;
//     }

//     const formData = new FormData();
//     formData.append('name', productName);
//     formData.append('price', parseFloat(productPrice));
//     formData.append('description', productDescription);
//     formData.append('address', productAddress);
//     formData.append('sellerId', sellerId);
//     if (productPhoto) {
//       formData.append('photo', productPhoto);
//     }

//     try {
//       const res = await fetch('http://localhost:5001/product/add', {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await res.json();
//       if (res.ok) {
//         setMessage('Product added successfully!');
//         fetchProducts();
//         setShowAddProductModal(false); // Close Add Product Modal after adding product
//       } else {
//         setMessage(data.message || 'Error adding product');
//       }
//     } catch (err) {
//       setMessage('Error adding product');
//       console.error('Error:', err);
//     }
//   };

//   const openProductDetailsModal = (product) => {
//     setSelectedProduct(product);
//     setShowProductDetailsModal(true);
//   };

//   const closeProductDetailsModal = () => {
//     setSelectedProduct(null);
//     setShowProductDetailsModal(false);
//   };

//   return (
//     <div className="dashboard-container">
//       <div className="header">
//         <h1 className="dashboard-title">Seller Dashboard</h1>
//         <p className="subheading">Manage your products and track your sales</p>
//       </div>

//       {message && <div className="alert">{message}</div>}

//       <div className="main-content">
//         <div className="product-section">
//           <h2 className="section-title">Your Products</h2>
//           {products.length === 0 ? (
//             <p className="no-products">You haven't added any products yet.</p>
//           ) : (
//             <div className="product-cards">
//               {products.map((product) => (
//                 <div key={product._id} className="product-card">
//                   <div className="product-card-image">
//                     <img
//                       src={`http://localhost:5001${product.photo}`}
//                       alt={product.name}
//                       className="product-image"
//                     />
//                   </div>
//                   <div className="product-card-details">
//                     <h4 className="product-name">{product.name}</h4>
//                     <p className="product-price">${product.price}</p>
//                     <button
//                       onClick={() => openProductDetailsModal(product)}
//                       className="view-more-btn"
//                     >
//                       See More
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="sales-section">
//           <h2 className="section-title">Product Sales</h2>
//           {productSales.length === 0 ? (
//             <p className="no-sales">No sales data available</p>
//           ) : (
//             <>
//               <div className="total-earnings">
//                 <h3>Total Earnings: ${earnings}</h3>
//               </div>
//               <div className="sales-cards">
//                 {productSales.map(({ product, salesCount, earnings }) => (
//                   <div key={product._id} className="sales-card">
//                     <h4 className="sales-product-name">{product.name}</h4>
//                     <p className="sales-count">{salesCount} sold</p>
//                     <p>Earnings: ${earnings}</p>
//                   </div>
//                 ))}
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Floating Action Button */}
//       <div className="floating-action-btn">
//         <button onClick={() => setShowAddProductModal(true)} className="btn-add-product">+</button>
//       </div>

//       {/* Modal for Adding Product */}
//       {showAddProductModal && (
//         <div className="modal-overlay">
//           <div className="modal-content">
//             <h3 className="modal-title">Add New Product</h3>
//             <form onSubmit={addProduct} className="product-form">
//               <input
//                 type="text"
//                 placeholder="Product Name"
//                 value={productName}
//                 onChange={(e) => setProductName(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="number"
//                 placeholder="Product Price"
//                 value={productPrice}
//                 onChange={(e) => setProductPrice(e.target.value)}
//                 className="form-input"
//               />
//               <textarea
//                 placeholder="Product Description"
//                 value={productDescription}
//                 onChange={(e) => setProductDescription(e.target.value)}
//                 className="form-textarea"
//                 rows="4"
//                 cols="50"
//               />

//               <input
//                 type="text"
//                 placeholder="Product Address"
//                 value={productAddress}
//                 onChange={(e) => setProductAddress(e.target.value)}
//                 className="form-input"
//               />
//               <input
//                 type="file"
//                 onChange={(e) => setProductPhoto(e.target.files[0])}
//                 className="form-input"
//               />
//               <button type="submit" className="btn-submit">Add Product</button>
//             </form>
//             <button className="close-btn" onClick={() => setShowAddProductModal(false)}>X</button>
//           </div>
//         </div>
//       )}

//       {/* Modal for Product Details */}
//       {showProductDetailsModal && selectedProduct && (
//         <div
//           className="product-details-modal-overlay"
//           onClick={closeProductDetailsModal}
//         >
//           <div
//             onClick={(e) => e.stopPropagation()}
//             className="product-details-modal-content"
//           >
//             <h3>{selectedProduct.name}</h3>
//             {selectedProduct.photo && (
//               <img
//                 src={`http://localhost:5001${selectedProduct.photo}`}
//                 style={{
//                   width: '100%',
//                   height: 'auto',
//                   borderRadius: '8px',
//                   marginBottom: '10px',
//                 }}
//                 alt={selectedProduct.name}
//                 className="product-details-image"
//               />
//             )}
//             <p><b>Price:</b> ${selectedProduct.price}</p>
//             <p><b>About:</b> {selectedProduct.description || 'No description available.'}</p>
//             <p><b>Seller Address:</b> {selectedProduct.address || 'Not mentioned'}</p>
//             <button onClick={closeProductDetailsModal} className="btn-close">
//               Close
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SellerDashboard;




import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import './SellerDashboard.css';

const SellerDashboard = () => {
  const location = useLocation();
  const { sellerId } = location.state || {};

  const [products, setProducts] = useState([]);
  const [productSales, setProductSales] = useState([]);
  const [earnings, setEarnings] = useState(0); // For total earnings
  const [message, setMessage] = useState('');
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productAddress, setProductAddress] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productPhoto, setProductPhoto] = useState(null);
  const [showAddProductModal, setShowAddProductModal] = useState(false); // State for Add Product Modal
  const [selectedProduct, setSelectedProduct] = useState(null); // For the "See More" Modal
  const [showProductDetailsModal, setShowProductDetailsModal] = useState(false); // State for Product Details Modal

  useEffect(() => {
    if (sellerId) {
      fetchProducts();
      fetchProductSales();
    }
  }, [sellerId]);

  const fetchProducts = async () => {
    try {
      const res = await fetch(`http://localhost:5001/products/seller/${sellerId}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      setMessage('Error fetching products');
    }
  };

  const fetchProductSales = async () => {
    try {
      const res = await fetch(`http://localhost:5001/seller/${sellerId}/product-sales`);
      const data = await res.json();
      setProductSales(data.productSales); // Assuming data contains productSales array
      setEarnings(data.totalEarnings); // Assuming totalEarnings is returned
    } catch (err) {
      setMessage('Error fetching product sales');
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    if (!productName || !productPrice) {
      setMessage('Please fill out all required fields');
      return;
    }

    const formData = new FormData();
    formData.append('name', productName);
    formData.append('price', parseFloat(productPrice));
    formData.append('description', productDescription);
    formData.append('address', productAddress);
    formData.append('sellerId', sellerId);
    if (productPhoto) {
      formData.append('photo', productPhoto);
    }

    try {
      const res = await fetch('http://localhost:5001/product/add', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setMessage('Product added successfully!');
        fetchProducts();
        setShowAddProductModal(false); // Close Add Product Modal after adding product
      } else {
        setMessage(data.message || 'Error adding product');
      }
    } catch (err) {
      setMessage('Error adding product');
      console.error('Error:', err);
    }
  };

  const openProductDetailsModal = (product) => {
    setSelectedProduct(product);
    setShowProductDetailsModal(true);

    // Scroll automatically to the product details modal
    window.scrollTo({
      top: window.innerHeight, // Scroll to the top of the modal
      behavior: 'smooth', // Smooth scroll effect
    });
  };

  const closeProductDetailsModal = () => {
    setSelectedProduct(null);
    setShowProductDetailsModal(false);
  };

  return (
    <div className="dashboard-container">
      <div className="header">
        <h1 className="dashboard-title">Seller Dashboard</h1>
        <p className="subheading">Manage your products and track your sales</p>
      </div>

      {message && <div className="alert">{message}</div>}

      <div className="main-content">
        <div className="product-section">
          <h2 className="section-title">Your Products</h2>
          {products.length === 0 ? (
            <p className="no-products">You haven't added any products yet.</p>
          ) : (
            <div className="product-cards">
              {products.map((product) => (
                <div key={product._id} className="product-card">
                  <div className="product-card-image">
                    <img
                      src={`http://localhost:5001${product.photo}`}
                      alt={product.name}
                      className="product-image"
                    />
                  </div>
                  <div className="product-card-details">
                    <h4 className="product-name">{product.name}</h4>
                    <p className="product-price">${product.price}</p>
                    <button
                      onClick={() => openProductDetailsModal(product)}
                      className="view-more-btn"
                    >
                      See More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="sales-section">
          <h2 className="section-title">Product Sales</h2>
          {productSales.length === 0 ? (
            <p className="no-sales">No sales data available</p>
          ) : (
            <>
              <div className="total-earnings">
                <h3>Total Earnings: ${earnings}</h3>
              </div>
              <div className="sales-cards">
                {productSales.map(({ product, salesCount, earnings }) => (
                  <div key={product._id} className="sales-card">
                    <h4 className="sales-product-name">{product.name}</h4>
                    <p className="sales-count">{salesCount} sold</p>
                    <p>Earnings: ${earnings}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="floating-action-btn">
        <button onClick={() => setShowAddProductModal(true)} className="btn-add-product">+</button>
      </div>

      {/* Modal for Adding Product */}
      {showAddProductModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 className="modal-title">Add New Product</h3>
            <form onSubmit={addProduct} className="product-form">
              <input
                type="text"
                placeholder="Product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="form-input"
              />
              <input
                type="number"
                placeholder="Product Price"
                value={productPrice}
                onChange={(e) => setProductPrice(e.target.value)}
                className="form-input"
              />
              <textarea
                placeholder="Product Description"
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                className="form-textarea"
                rows="4"
                cols="50"
              />

              <input
                type="text"
                placeholder="Product Address"
                value={productAddress}
                onChange={(e) => setProductAddress(e.target.value)}
                className="form-input"
              />
              <input
                type="file"
                onChange={(e) => setProductPhoto(e.target.files[0])}
                className="form-input"
              />
              <button type="submit" className="btn-submit">Add Product</button>
            </form>
            <button className="close-btn" onClick={() => setShowAddProductModal(false)}>X</button>
          </div>
        </div>
      )}

      {/* Modal for Product Details */}
      {showProductDetailsModal && selectedProduct && (
        <div
          className="product-details-modal-overlay"
          onClick={closeProductDetailsModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="product-details-modal-content"
          >
            <h3>{selectedProduct.name}</h3>
            {selectedProduct.photo && (
              <img
                src={`http://localhost:5001${selectedProduct.photo}`}
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '8px',
                  marginBottom: '10px',
                }}
                alt={selectedProduct.name}
                className="product-details-image"
              />
            )}
            <p><b>Price:</b> ${selectedProduct.price}</p>
            <p><b>About:</b> {selectedProduct.description || 'No description available.'}</p>
            <p><b>Seller Address:</b> {selectedProduct.address || 'Not mentioned'}</p>
            <button onClick={closeProductDetailsModal} className="btn-close">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
