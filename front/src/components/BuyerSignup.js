// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const BuyerSignup = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const[name,setName]=useState('');
//   const navigate = useNavigate();

//   const handleSignup = async (e) => {
//     e.preventDefault();
//     const response = await fetch('http://localhost:5001/buyer/signup', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ name,email, password }),
//     });
//     const data = await response.json();
//     if (response.ok) {
     
//       //navigate('/dashboard/buyer', { state: { buyerId: data._id } });
//       navigate("/")
//     } else {
//       alert(data.message || 'Signup failed');
//     }
//   };

//   return (
//     <div>
//       <h2>Buyer Signup</h2>
//       <form onSubmit={handleSignup}>
//       <input
//           type="text"
//           placeholder="Name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Signup</button>
//       </form>
//     </div>
//   );
// };

// export default BuyerSignup;


import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BuyerSignup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const response = await fetch('http://localhost:5001/buyer/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await response.json();
    if (response.ok) {
      navigate('/');
    } else {
      alert(data.message || 'Signup failed');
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
          Create an Account
        </h2>
        <p style={{ color: '#555', marginBottom: '20px', fontSize: '16px' }}>
          Join us to explore the best deals and products.
        </p>
        <form onSubmit={handleSignup}>
          <div style={{ marginBottom: '20px' }}>
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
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
            Sign Up
          </button>
        </form>
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#888' }}>
          Already have an account?{' '}
          <a href="/buyer-login" style={{ color: '#007BFF', textDecoration: 'none' }}>
            Log in here
          </a>
        </p>
      </div>
    </div>
  );
};

export default BuyerSignup;
