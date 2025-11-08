import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import './App.css';

function App() {
  const [page, setPage] = useState('login'); 
  // pages: 'login', 'register', 'forgot', 'reset'

  const renderPage = () => {
    switch (page) {
      case 'login':
        return <LoginForm onForgot={() => setPage('forgot')} />;
      case 'register':
        return <RegisterForm />;
      case 'forgot':
        return <ForgotPassword onBack={() => setPage('login')} onReset={() => setPage('reset')} />;
      case 'reset':
        return <ResetPassword onBack={() => setPage('login')} />;
      default:
        return <LoginForm />;
    }
  };

  return (
    <div className="app-container">
      <h1>React Auth System 🔐</h1>
      {renderPage()}

      {page === 'login' && (
        <p className="switch-text">
          Don’t have an account? 
          <button className="link-button" onClick={() => setPage('register')}>
            Register
          </button>
        </p>
      )}

      {page === 'register' && (
        <p className="switch-text">
          Already have an account? 
          <button className="link-button" onClick={() => setPage('login')}>
            Login
          </button>
        </p>
      )}
    </div>
  );
}

export default App;
