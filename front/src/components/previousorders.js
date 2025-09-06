
// import React, { useState } from 'react';
// import { useLocation } from 'react-router-dom';

// const previousOrders=()=>{
//     const navigate = useNavigate();
//     const location = useLocation();
//     const { buyerId } = location.state || {}; // Get buyerId from the state
//     console.log("buyer", buyerId);
//      const [previousOrders, setPreviousOrders] = useState([]);

//      const fetchPreviousOrders = async () => {
//         try {
//           const res = await fetch(`http://localhost:5001/orders/${buyerId}`);
//           const data = await res.json();
//           if (Array.isArray(data)) {
//             setPreviousOrders(data);
//           } else {
//             console.error('Expected an array of orders, but got:', data);
//             setPreviousOrders([]);
//           }
//         } catch (err) {
//           console.error('Error fetching previous orders:', err);
//           setPreviousOrders([]);
//         }
//       };

//       return (
//         <div>
//           <h3>Your Previous Orders</h3>
//           {Array.isArray(previousOrders) && previousOrders.length === 0 ? (
//             <p>No previous orders found</p>
//           ) : (
//             Array.isArray(previousOrders) && (
//               <div className="orders-box">
//                 <ul>
//                   {previousOrders.map((order) => (
//                     <li key={order._id} className="order-item">
//                       <div className="order-header">
//                         <strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString()}
//                       </div>
//                       <ul className="order-products">
//                         {order.products.map((product) => (
//                           <li key={product._id} className="product-item">
//                             {product.name} - ${product.price}, Quantity: {product.quantity}
//                           </li>
//                         ))}
//                       </ul>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )
//           )}
    
//           <style jsx>{`
//             .orders-box {
//               background-color: #f9f9f9;
//               padding: 20px;
//               border-radius: 8px;
//               box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
//               margin-top: 20px;
//             }
    
//             .order-item {
//               padding: 15px;
//               margin-bottom: 20px;
//               background-color: #fff;
//               border-radius: 8px;
//               box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
//             }
    
//             .order-header {
//               font-size: 16px;
//               font-weight: bold;
//               color: #333;
//               margin-bottom: 10px;
//             }
    
//             .order-products {
//               list-style: none;
//               padding-left: 20px;
//             }
    
//             .product-item {
//               font-size: 14px;
//               color: #555;
//               margin-bottom: 5px;
//             }
    
//             ul {
//               padding-left: 0;
//             }
//           `}</style>
//         </div>
//       );
    
// };
// export default previousOrders;




import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PreviousOrders = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { buyerId } = location.state || {}; // Get buyerId from the state
  console.log('buyer-previous', buyerId);

  const [previousOrders, setPreviousOrders] = useState([]);

  // Fetch previous orders when component mounts
  useEffect(() => {
    if (buyerId) {
      fetchPreviousOrders();
    }
  }, [buyerId]);

  const fetchPreviousOrders = async () => {
    try {
      const res = await fetch(`http://localhost:5001/orders/${buyerId}`);
      const data = await res.json();
      if (Array.isArray(data)) {
        setPreviousOrders(data);
      } else {
        console.error('Expected an array of orders, but got:', data);
        setPreviousOrders([]);
      }
    } catch (err) {
      console.error('Error fetching previous orders:', err);
      setPreviousOrders([]);
    }
  };
  const handleback=async () => {
    navigate("/buyer-dashboard",{state:{buyerId}})
  }

  return (
    <div>
        <div>
            <button onClick={handleback}>
                back
            </button>
        </div>
      <h3>Your Previous Orders</h3>
      {Array.isArray(previousOrders) && previousOrders.length === 0 ? (
        <p>No previous orders found</p>
      ) : (
        Array.isArray(previousOrders) && (
          <div className="orders-box">
            <ul>
              {previousOrders.map((order) => (
                <li key={order._id} className="order-item">
                  <div className="order-header">
                    <strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString()}
                  </div>
                  <ul className="order-products">
                    {order.products.map((product) => (
                      <li key={product._id} className="product-item">
                        {product.name} - ${product.price}, Quantity: {product.quantity}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        )
      )}

      <style jsx>{`
        .orders-box {
          background-color: #f9f9f9;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          margin-top: 20px;
        }

        .order-item {
          padding: 15px;
          margin-bottom: 20px;
          background-color: #fff;
          border-radius: 8px;
          box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
        }

        .order-header {
          font-size: 16px;
          font-weight: bold;
          color: #333;
          margin-bottom: 10px;
        }

        .order-products {
          list-style: none;
          padding-left: 20px;
        }

        .product-item {
          font-size: 14px;
          color: #555;
          margin-bottom: 5px;
        }

        ul {
          padding-left: 0;
        }
      `}</style>
    </div>
  );
};

export default PreviousOrders;
