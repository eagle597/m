import React, { useState } from 'react';

function ForgotPassword({ onBack, onReset }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setMessage('Please enter your email address.');
      return;
    }

    // Simulate sending reset link
    setMessage(`A password reset link has been sent to ${email}`);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Forgot Password</h2>

      {message && <p className="success">{message}</p>}

      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button type="submit">Send Reset Link</button>

      <p className="switch-text">
        <button className="link-button" type="button" onClick={onReset}>
          Already have a reset code?
        </button>
      </p>

      <p className="switch-text">
        <button className="link-button" type="button" onClick={onBack}>
          Back to Login
        </button>
      </p>
    </form>
  );
}

export default ForgotPassword;
