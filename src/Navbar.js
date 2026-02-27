// src/Navbar.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8000/predictor/check-auth/', {
    credentials: 'include'
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("Auth check response:", data);
      setIsLoggedIn(data.authenticated);
    })
    .catch((err) => console.error(err));
}, []);

  const handleLogout = () => {
    fetch('http://localhost:8000/predictor/logout/', {
      method: 'POST',
      credentials: 'include',
    })
      .then(() => {
        setIsLoggedIn(false);
        navigate('/login');
      })
      .catch((err) => console.error(err));
  };

  return (
    <nav style={styles.nav}>
      <h1 style={styles.logo}>NutriAid</h1>
      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/predict" style={styles.link}>Predict</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
        {/* <li className="nav-item">
            <a className="nav-link" href="/contact">Contact</a>
        </li> */}
        <Link to="/about" style={styles.link}>About</Link>

        {isLoggedIn ? (
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={styles.link}>Login</Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    background: '#4CAF50',
    color: 'white',
    position: 'sticky',
    top: 0,
    zIndex: 999,
  },
  logo: {
    margin: 0,
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  logoutBtn: {
    background: 'transparent',
    border: '1px solid white',
    color: 'white',
    padding: '0.5rem 1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
  }
};

export default Navbar;
