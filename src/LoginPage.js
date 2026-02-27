// LoginPage.js

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:8000/predictor/login/', 
        { username, password },
        {
            headers: {
            'Content-Type': 'application/json',
            },
            withCredentials: true   // ✅ Add this line!
        });


      if (response.data.success) {
        setMessage('Login successful! Redirecting...');
        navigate('/predict');
      } else {
        setMessage(response.data.message || 'Login failed.');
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
      <h2 className="text-center mb-4">Login to NutriAid</h2>
      <form onSubmit={handleLogin} className="col-md-6 offset-md-3">
        <div className="mb-3">
          <label>Username</label>
          <input type="text" className="form-control"
            value={username} onChange={(e) => setUsername(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control"
            value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" className="btn btn-success w-100">Login</button>
        <p className="text-center mt-3 text-danger">{message}</p>
      </form>
    </div>
  );
};

export default LoginPage;
