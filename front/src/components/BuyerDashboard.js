

import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BuyerDashboard.css';
const BuyerDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { buyerId } = location.state || {}; // Get buyerId from the state
  console.log("buyer", buyerId);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]); // State for cart
  const [previousOrders, setPreviousOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // For the modal
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal visibility
  const [buyerName, setBuyerName] = useState('');
  const [animatedCardId, setAnimatedCardId] = useState(null);
  const [visibleCards, setVisibleCards] = useState([]); // Track which cards are visible

  useEffect(() => {
    let timer;
    if (products.length > 0) {
      products.forEach((_, index) => {
        timer = setTimeout(() => {
          setVisibleCards((prev) => [...prev, index]);
        }, index * 200); // Adjust delay (200ms between each card)
      });
    }
    return () => clearTimeout(timer); // Cleanup timer on component unmount
  }, [products]);
  

  useEffect(() => {
    // Load cart from localStorage on page load
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart)); // Set the saved cart if it exists
    }
    fetchProducts();
   
  
  }, []);

  useEffect(() => {
    const fetchBuyerName = async () => {
      if (!buyerId) {
        setBuyerName('');
       
        return; // Skip fetching if no ID is provided
      }

      try {
        const response = await fetch(`http://localhost:5001/api/buyer/${buyerId}`);
        if (response.ok) {
          const data = await response.json();
          setBuyerName(data.name);
         
        } else {
          const errorData = await response.json();
          setBuyerName('');
         
        }
      } catch (error) {
        console.error('Error:', error);
        setBuyerName('');
       
      }
    };

    fetchBuyerName();
  }, [buyerId]); // Run the effect when buyerId changes

  
  // Fetch available products
  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:5001/products');
      const data = await res.json();
      console.log("data",data)
      setProducts(data);
    } catch (err) {
      console.log('Error fetching products:', err);
    }
  };

 
  const addToCart = (product) => {
    const userConfirmed = window.confirm(`Are you sure you want to add ${product.name} to the cart?`);
  
    if (userConfirmed) {
      const existingProduct = cart.find(item => item._id === product._id);
      if (existingProduct) {
        // If product already exists in cart, increase quantity
        const updatedCart = cart.map(item =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
      } else {
        // If product doesn't exist in cart, add it with quantity 1
        const updatedCart = [...cart, { ...product, quantity: 1 }];
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
      }
    }
  };
  
  // Function to remove product from cart
  const removeFromCart = (productId) => {
    setCart(cart.filter(product => product._id !== productId));
    localStorage.setItem('cart', JSON.stringify(cart.filter(product => product._id !== productId)));
  };

  // Function to decrease quantity of a product
  const decreaseQuantity = (productId) => {
    const updatedCart = cart.map(item =>
      item._id === productId
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
        : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  
  
  
  const placeOrder = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty! Please add products before placing an order.');
      return;
    }
  
    const orderDetails = {
      buyerId: buyerId,
      products: cart.map(product => ({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
      })),
      totalPrice: cart.reduce((acc, product) => acc + product.price * product.quantity, 0),
    };
    console.log("Order details:", orderDetails);
  
    // Send order details to Payment Page
    navigate('/payment', { state: { orderDetails } });
  };
  

  const handlepreviousorders=async () => {
    navigate("/prevorders",{state:{buyerId}})
  }


  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };
  // Calculate total price
  //const totalPrice = cart.redue((acc, product) => acc + product.price * product.quantity, 0);
  const totalPrice = cart.reduce((acc, product) => acc + product.price * product.quantity, 0);


  
  return (
    <div>
      <h2><b>Welcome:  </b>{buyerName}!</h2>
      <h3>Available Products</h3>
     
  <button
    onClick={handlepreviousorders}
    style={{
      position: 'absolute',
      top: '50px',
      right: '10px',
      padding: '10px 20px',
      backgroundColor: '#007BFF',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
    }}
  >
    Previous Orders
  </button>

     
        {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px',
          }}
        >
          {products.map((product, index) => (
            <div
              key={product._id}
              style={{
                border: '1px solid #ddd',
                padding: '20px',
                borderRadius: '8px',
                textAlign: 'center',
                backgroundColor: '#f9f9f9',
                opacity: visibleCards.includes(index) ? 1 : 0, // Control visibility
                transform: visibleCards.includes(index)
                  ? 'translateY(0)'
                  : 'translateY(20px)', // Slide in effect
                transition: 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s ease', // Smooth transition
              }}
              className="card" // Add a class for hover styling
            >
              {product.photo && (
                <img
                  src={`http://localhost:5001${product.photo}`}
                  alt={product.name || 'Product Image'}
                  style={{
                    width: '100px',
                    height: '100px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    marginBottom: '10px',
                  }}
                />
              )}

              <h4>{product.name}</h4>
              <p>Price: ${product.price}</p>

              <button
                onClick={() => openModal(product)}
                style={{
                  padding: '10px',
                  backgroundColor: '#007BFF',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  marginBottom: '10px',
                }}
              >
                See More
              </button>
              <div>
                <button
                  onClick={() => addToCart(product)}
                  style={{
                    padding: '10px',
                    backgroundColor: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

          {isModalOpen && selectedProduct && (
            <div
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 1000,
              }}
              onClick={closeModal}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                style={{
                  backgroundColor: '#fff',
                  padding: '20px',
                  borderRadius: '8px',
                  width: '400px',
                  maxWidth: '90%',
                  height: '600px',
                  overflowY: 'auto',
                }}
              >
                <h3>{selectedProduct.name}</h3>
                {selectedProduct.photo && (
                  <img
                    src={`http://localhost:5001${selectedProduct.photo}`}
                    alt={selectedProduct.name || 'Product Image'}
                    style={{
                      width: '100%',
                      height: 'auto',
                      borderRadius: '8px',
                      marginBottom: '10px',
                    }}
                  />
                )}
                <p>
                  <b>Price:</b> ${selectedProduct.price}
                </p>
                <p>
                  <b>About:</b> {selectedProduct.description || 'No description available.'}
                </p>
                <p>
                  <b>Seller Address:</b> {selectedProduct.address || 'Not mentioned'}
                </p>
                <button
                  onClick={closeModal}
                  style={{
                    padding: '10px',
                    backgroundColor: '#FF0000',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    marginTop: '10px',
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CSS for animations */}
      <style>
        {`
        @keyframes fadeIn {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .card {
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .card:hover {
          transform: translateY(-10px); /* Move card slightly up on hover */
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Add shadow for hover effect */
          border-color: #00ffcc; /* Change border color to a radium color on hover */
        }
        `}
      </style>

<h3 className="cart-header">Your Cart</h3>
{cart.length === 0 ? (
  <p className="empty-cart">Your cart is empty</p>
) : (
  <ul className="cart-list">
    {cart.map((product) => (
      <li key={product._id} className="cart-item">
        <div className="product-info">
          <span className="product-name">{product.name}</span>
          <span className="product-price">${product.price}</span> x
          <span className="product-quantity">{product.quantity}</span>
        </div>
        <div className="cart-buttons">
          <button className="quantity-btn" onClick={() => decreaseQuantity(product._id)}>-</button>
          <button className="quantity-btn" onClick={() => addToCart(product)}>+</button>
          <button className="remove-btn" onClick={() => removeFromCart(product._id)}>Remove</button>
        </div>
      </li>
    ))}
  </ul>
)}

{/* 
      <h3>Total Price: ${totalPrice}</h3>

      {cart.length > 0 && (
        <div>
          <button onClick={placeOrder}>Place Order</button>
        </div>
      )} */}
      <h3 style={{ color: '#1E90FF', fontSize: '1.5rem', fontWeight: 'bold' }}>
  Total Price: ${totalPrice}
</h3>

{cart.length > 0 && (
  <div style={{  marginTop: '1rem' }}>
    <button
      onClick={placeOrder}
      style={{
        backgroundColor: '#FF4500', // Button background color
        color: 'white',            // Button text color
        border: 'none',
        padding: '10px 20px',
        fontSize: '1rem',
        borderRadius: '8px',       // Slightly more rounded corners
        cursor: 'pointer',
        transition: 'background-color 0.3s ease',
      }}
      onMouseOver={(e) => (e.target.style.backgroundColor = '#FF6347')} // Hover color
      onMouseOut={(e) => (e.target.style.backgroundColor = '#FF4500')}  // Original color
    >
      Place Order
    </button>
  </div>
)}




    </div>
  );
};

export default BuyerDashboard;


