// HomePage.js

import React from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './App.css';
import img1 from './Nutriaid.png';
import img2 from './img2.jpg';
import img3 from './img3.jpg';

const HomePage = () => {
  return (

    <>
        {/* Carousel */}
              <div id="nutriCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
                <div className="carousel-inner">
        
                  <div className="carousel-item active">
                    <img src={img1} className="d-block w-100 rounded" alt="Healthy Food" />
                    <div className="carousel-caption d-none d-md-block" style={{ fontWeight:'bold',fontSize: '20px',color: 'black',textDecoration:'underline', backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(2px)',
                        borderRadius: '10px',
                        padding: '10px 15px',
                         }} >
                      <h5 style={{fontWeight:'bold'}} >Identify Deficiencies Easily</h5>
                      <p>We predict nutritional gaps based on your lifestyle and symptoms.</p>
                    </div>
                  </div>
        
                  <div className="carousel-item">
                    <img src={img2} className="d-block h-20 w-100 rounded" alt="Natural Remedies" style={{ height: '400px', objectFit: 'cover' }} />
                    <div className="carousel-caption d-none d-md-block" style={{ fontWeight:'bold', backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(2px)',
                        borderRadius: '10px',
                        padding: '10px 15px',
                        color: '#fff'}} >
                      <h5>Natural Remedies</h5>
                      <p>Get science-backed, vegetarian-friendly natural suggestions.</p>
                    </div>
                  </div>
        
                  <div className="carousel-item">
                    <img src={img3} className="d-block w-100 rounded" alt="Data Charts" style={{ height: '400px', objectFit: 'cover' }} />
                    <div className="carousel-caption d-none d-md-block" style={{ fontWeight:'bold', backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(2px)',
                        borderRadius: '10px',
                        padding: '10px 15px',
                        color: '#fff',}}>
                      <h5>Visual Reports</h5>
                      <p>View symptoms and predictions in visual charts and download PDFs.</p>
                    </div>
                  </div>
        
                </div>
        
                
                <button className="carousel-control-prev" type="button" data-bs-target="#nutriCarousel" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#nutriCarousel" data-bs-slide="next">
                  <span className="carousel-control-next-icon" aria-hidden="true"></span>
                </button>
              </div>

        <div className="container mt-5 text-center">
            <h1 className="mb-4">Welcome to NutriAid 🥦</h1>
            <p className="lead">
                Your AI-powered guide to detect nutritional deficiencies and suggest natural remedies.
            </p>
      
            <div className="mt-4">
                <Link to="/signup" className="btn btn-danger mx-2">Signup</Link>
                <Link to="/login" className="btn btn-primary mx-2">Login</Link>
                <Link to="/predict" className="btn btn-success mx-2">Try Prediction</Link>
                <Link to="/about" className="btn btn-info mx-2">About Us</Link>
            </div>
        </div>
    </>

   
  );
};

export default HomePage;
