



// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   const { orderDetails } = location.state || {}; 

//   const [paymentStatus, setPaymentStatus] = useState(''); 

  
//   const handlePayment = async () => {
  
//     const paymentSuccessful = false; 

//     if (paymentSuccessful) {
//       setPaymentStatus('Payment successful!');
//       await placeOrder(); 
//     } else {
//       setPaymentStatus('Payment failed! Please try again.');
//     }
//   };

  
//   const placeOrder = async () => {
//     try {
//       const res = await fetch('http://localhost:5001/orders', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(orderDetails),
//       });
//       const data = await res.json();
      
//       if (res.ok) {
//         console.log('Order placed successfully:', data);
//         navigate('/order-confirmation', { state: { orderId: data._id } });
//       } else {
//         console.log('Error placing order:', data);
//       }
//     } catch (err) {
//       console.error('Error:', err);
//     }
//   };

//   return (
//     <div>
//       <h2>Payment Page</h2>
//       <h3>Total Price: ${orderDetails?.totalPrice}</h3>
//       <button onClick={handlePayment}>Proceed with Payment</button>
//       {paymentStatus && <p>{paymentStatus}</p>}
//     </div>
//   );
// };

// export default PaymentPage;


// import React, { useState } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

// const PaymentPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [qrCodeUrl, setQRCodeUrl] = useState(null);
 
//   const { orderDetails } = location.state || {};

//   const [paymentStatus, setPaymentStatus] = useState('');
//   const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

//   const handlePayment = async () => {
    
//       await processQRPayment();
    
//   };

  

//   const processQRPayment = async () => {
//     try {
//       const response = await fetch('http://localhost:5001/generate-qr', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           amount: orderDetails?.totalPrice,  // Ensure this value is not undefined or null
//           orderId: 134567,    // Ensure this value is available
//         }),
//       });
  
//       const { qrCodeUrl } = await response.json();
  
//       if (qrCodeUrl) {
//         setPaymentStatus('Please scan the QR code to complete the payment.');
//         setQRCodeUrl(qrCodeUrl); // Store QR code URL
//         placeOrder();
//       } else {
//         setPaymentStatus('Error generating QR code.');
//       }
//     } catch (err) {
//       console.error('Error processing QR payment:', err);
//       setPaymentStatus('Payment failed! Please try again.');
//     }
//   };
  
  
  

//   const placeOrder = async () => {
//     try {
//       const res = await fetch('http://localhost:5001/orders', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(orderDetails),
//       });
//       const data = await res.json();

//       if (res.ok) {
//         console.log('Order placed successfully:', data);
        
//       } else {
//         console.log('Error placing order:', data);
//       }
//     } catch (err) {
//       console.error('Error:', err);
//     }
//   };

//   return (
//     <div>
//       <h2>Payment Page</h2>
//       <h3>Total Price: ${orderDetails?.totalPrice}</h3>


//       <button onClick={handlePayment}>Proceed with Payment</button>
//       <div>
//       {qrCodeUrl && <img src={qrCodeUrl} alt="QR Code" />}

//       </div>
//       {paymentStatus && <p>{paymentStatus}</p>}
//     </div>
//   );
// };

// export default PaymentPage;

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [qrCodeUrl, setQRCodeUrl] = useState(null);
  const { orderDetails } = location.state || {};
  const [paymentStatus, setPaymentStatus] = useState('');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

  const handlePayment = async () => {
    await processQRPayment();
  };

  const processQRPayment = async () => {
    try {
      const response = await fetch('http://localhost:5001/generate-qr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: orderDetails?.totalPrice,
          orderId: 134567,
        }),
      });

      const { qrCodeUrl } = await response.json();

      if (qrCodeUrl) {
        setPaymentStatus('Please scan the QR code to complete the payment.');
        setQRCodeUrl(qrCodeUrl); // Store QR code URL
        placeOrder();
      } else {
        setPaymentStatus('Error generating QR code.');
      }
    } catch (err) {
      console.error('Error processing QR payment:', err);
      setPaymentStatus('Payment failed! Please try again.');
    }
  };

  const placeOrder = async () => {
    try {
      const res = await fetch('http://localhost:5001/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderDetails),
      });
      const data = await res.json();

      if (res.ok) {
        console.log('Order placed successfully:', data);
      } else {
        console.log('Error placing order:', data);
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="payment-page">
      <h2 className="title">Payment Page</h2>
      <div className="order-details">
        <h3>Total Price: <span className="amount">${orderDetails?.totalPrice}</span></h3>
      </div>
      <div className="payment-options">
        <button className="payment-button" onClick={handlePayment}>Proceed with Payment</button>
      </div>
      
      {qrCodeUrl && (
        <div className="qr-code-container">
          <img src={qrCodeUrl} alt="QR Code" className="qr-code" />
        </div>
      )}
      
      {paymentStatus && <p className="payment-status">{paymentStatus}</p>}

      {/* Inline CSS */}
      <style jsx>{`
        /* General Styles */
        body {
          font-family: 'Arial', sans-serif;
          background-color: #f4f7fc;
          margin: 0;
          padding: 0;
        }

        .payment-page {
          width: 90%;
          max-width: 800px;
          margin: 20px auto;
          background-color: white;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .title {
          text-align: center;
          color: #2c3e50;
          font-size: 24px;
        }

        .order-details {
          text-align: center;
          margin-bottom: 20px;
        }

        .amount {
          font-size: 20px;
          font-weight: bold;
          color: #27ae60;
        }

        .payment-options {
          text-align: center;
          margin-bottom: 20px;
        }

        .payment-button {
          background-color: #27ae60;
          color: white;
          font-size: 18px;
          padding: 10px 20px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .payment-button:hover {
          background-color: #2ecc71;
        }

        .qr-code-container {
          text-align: center;
          margin: 20px 0;
        }

        .qr-code {
          max-width: 100%;
          height: auto;
          border: 2px solid #ddd;
          padding: 10px;
          background-color: #f7f7f7;
        }

        .payment-status {
          text-align: center;
          color: #e74c3c;
          font-size: 18px;
        }
      `}</style>
    </div>
  );
};

export default PaymentPage;
