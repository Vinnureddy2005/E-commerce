// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const BuyerLogin = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     try {
//       // Assume we have a login endpoint for buyer authentication
//       const res = await fetch('http://localhost:5001/buyer/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });

//       const data = await res.json();
//       if (res.ok) {
//         // Redirect to Buyer Dashboard with buyerId passed via state
//         navigate('/buyer-dashboard', { state: { buyerId: data.buyerId } });
//       } else {
//         setError(data.message || 'Login failed');
//       }
//     } catch (err) {
//       setError('An error occurred while logging in');
//     }
//   };

//   return (
//     <div>
//       <h2>Buyer Login</h2>
//       <form onSubmit={handleLogin}>
//         <div>
//           <label>Email:</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />
//         </div>
//         <div>
//           <label>Password:</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         {error && <p>{error}</p>}
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// };

// export default BuyerLogin;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BuyerLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5001/buyer/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        navigate('/buyer-dashboard', { state: { buyerId: data.buyerId } });
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred while logging in');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#f4f7fc',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          backgroundColor: '#fff',
          padding: '40px',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '450px',
          textAlign: 'center',
        }}
      >
        <h2 style={{ fontSize: '28px', color: '#333', marginBottom: '20px', fontWeight: 'bold' }}>
          Buyer Login
        </h2>
        <p style={{ color: '#555', marginBottom: '20px', fontSize: '16px' }}>
          Please log in to continue shopping and manage your orders.
        </p>
        {error && (
          <p style={{ color: '#ff4d4d', marginBottom: '20px', fontSize: '16px' }}>
            {error}
          </p>
        )}
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '14px',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '14px',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#007BFF',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '18px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
              outline: 'none',
            }}
          >
            Log In
          </button>
        </form>
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#888' }}>
          Don't have an account?{' '}
          <a href="/buyer-signup" style={{ color: '#007BFF', textDecoration: 'none' }}>
            Sign up here
          </a>
        </p>
      </div>
    </div>
  );
};

export default BuyerLogin;
