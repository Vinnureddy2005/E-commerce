// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// const HomePage = () => {
//   const navigate = useNavigate();

//   return (
//     <div style={styles.container}>
//       <h1 style={styles.title}>Welcome to Our Platform</h1>
//       <div style={styles.buttonGroup}>
//         <button
//           style={styles.button}
//           onClick={() => navigate('/seller-login')}
//         >
//           Seller Login
//         </button>
//         <button
//           style={styles.button}
//           onClick={() => navigate('/seller-signup')}
//         >
//           Seller Signup
//         </button>
//         <button
//           style={styles.button}
//           onClick={() => navigate('/buyer-login')}
//         >
//           Buyer Login
//         </button>
//         <button
//           style={styles.button}
//           onClick={() => navigate('/buyer-signup')}
//         >
//           Buyer Signup
//         </button>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     textAlign: 'center',
//     marginTop: '50px',
//     fontFamily: 'Arial, sans-serif',
//   },
//   title: {
//     fontSize: '2.5rem',
//     color: '#333',
//     marginBottom: '20px',
//   },
//   buttonGroup: {
//     display: 'flex',
//     justifyContent: 'center',
//     gap: '15px',
//   },
//   button: {
//     backgroundColor: '#4CAF50',
//     border: 'none',
//     color: 'white',
//     padding: '15px 20px',
//     textAlign: 'center',
//     fontSize: '1rem',
//     cursor: 'pointer',
//     borderRadius: '5px',
//     transition: 'all 0.3s ease',
//   },
// };

// export default HomePage;

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [animate, setAnimate] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 300); // Trigger animation after 300ms
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.overlay}>
        <div style={styles.content}>
          <h1 style={{ ...styles.title, animation: animate ? 'fadeIn 1s ease-out' : '' }}>
            Welcome to Our Platform
          </h1>
          <p style={{ ...styles.subtitle, animation: animate ? 'fadeIn 1.3s ease-out' : '' }}>
            Connecting Buyers and Sellers with Ease
          </p>
          <div style={styles.buttonGroup}>
            <button
              style={{ ...styles.button, animation: animate ? 'fadeIn 1.5s ease-out' : '' }}
              onClick={() => navigate('/buyer-login')}
            >
              User
            </button>
            <button
              style={{ ...styles.button, animation: animate ? 'fadeIn 1.7s ease-out' : '' }}
              onClick={() => navigate('/seller-login')}
            >
              Seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    backgroundImage: 'url("https://img.freepik.com/premium-photo/yellow-blue-abstract-creative-background-blue-abstract-background-geometric-background_481527-27945.jpg")', // Replace with your background image
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: `'Montserrat', sans-serif`, // Modern, clean font
    position: 'relative',
    overflow: 'hidden',
    boxSizing: 'border-box',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Slightly transparent overlay for contrast
    width: '100%',
    height: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: '40px',
    borderRadius: '15px',
  },
  content: {
    color: '#fff',
    maxWidth: '600px',
    padding: '30px',
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Darker background to contrast text
    borderRadius: '20px',
    boxShadow: '0 8px 16px rgba(0, 0, 0, 0.4)',
  },
  title: {
    fontSize: '3rem',
    fontWeight: '700',
    marginBottom: '20px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },
  subtitle: {
    fontSize: '1.2rem',
    fontWeight: '400',
    marginBottom: '40px',
    letterSpacing: '1px',
  },
  buttonGroup: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#4CAF50', // Premium green color
    border: 'none',
    color: '#fff',
    padding: '15px 30px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    borderRadius: '30px',
    transition: '0.3s ease',
    width: '200px',
    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.3)',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    fontWeight: '500',
  },
};

export default HomePage;
