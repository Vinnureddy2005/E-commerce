import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import PaymentConfirmation from './components/ PaymentConfirmation';
import BuyerDashboard from './components/BuyerDashboard';
import BuyerLogin from './components/BuyerLogin';
import BuyerSignup from './components/BuyerSignup';
import HomePage from './components/HomePage';
import PaymentPage from './components/PaymanetPage';
import SellerDashboard from './components/SellerDashboard';
import SellerLogin from './components/SellerLogin';
import SellerSignup from './components/SellerSignup';
import PreviousOrders from './components/previousorders';

const App = () => {
  return (
    <div>
      
      <Router>
        <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/seller-signup" element={<SellerSignup/>} />
       
        <Route path="/buyer-signup" element={<BuyerSignup/>} />
          <Route path="/buyer-login" element={<BuyerLogin />} />
          <Route path="/seller-login" element={<SellerLogin />} />
          <Route
            path="/buyer-dashboard"
            element={<BuyerDashboard />}
          />
          <Route
            path="/seller-dashboard"
            element={<SellerDashboard />}
          />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/payment-confirmation" element={<PaymentConfirmation />} />
            <Route path="/prevorders" element={<PreviousOrders />} />

        </Routes>
      </Router>
    </div>
  );
};

export default App;
