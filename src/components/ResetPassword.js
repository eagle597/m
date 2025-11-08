import React, { useState } from 'react';

function ResetPassword({ onBack }) {
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!code || !password || !confirm) {
      setMessage('Please fill all fields.');
      return;
    }

    if (password !== confirm) {
      setMessage('Passwords do not match.');
      return;
    }

    setMessage('✅ Password successfully reset! You can now log in.');
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Reset Password</h2>

      {message && <p className={message.startsWith('✅') ? 'success' : 'error'}>
        {message}
      </p>}

      <div className="form-group">
        <label>Reset Code</label>
        <input
          type="text"
          placeholder="Enter reset code from email"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>New Password</label>
        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Confirm Password</label>
        <input
          type="password"
          placeholder="Confirm new password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
      </div>

      <button type="submit">Reset Password</button>

      <p className="switch-text">
        <button className="link-button" type="button" onClick={onBack}>
          Back to Login
        </button>
      </p>
    </form>
  );
}

export default ResetPassword;
