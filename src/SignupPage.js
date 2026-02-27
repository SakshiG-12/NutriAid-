// SignupPage.js

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const [username, setUsername] = useState('');
  const [password1, setPassword1] = useState('');
  const [password2, setPassword2] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();  //  initialize

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password1 !== password2) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.post('http://localhost:8000/predictor/signup/', 
        {username, password1, password2}, 
        {
            headers: {
            'Content-Type': 'application/json',
            }
        });

      if (response.data.success) {
        setMessage("Signup successful! Redirecting...");
        navigate('/predict');  // redirect after success
      } else {
        setMessage(response.data.message || "Signup failed.");
      }
    } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
            setMessage(error.response.data.message);
        } 
        else {
        setMessage('An error occurred. Try again.');
        }
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Create Your Account</h2>
      <form onSubmit={handleSignup} className="col-md-6 offset-md-3">
        <div className="mb-3">
          <label>Username</label>
          <input type="text" className="form-control"
            value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control"
            value={password1} onChange={(e) => setPassword1(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label>Confirm Password</label>
          <input type="password" className="form-control"
            value={password2} onChange={(e) => setPassword2(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Sign Up</button>
        <p className="text-center mt-3 text-danger">{message}</p>
      </form>
    </div>
  );
};

export default SignupPage;
