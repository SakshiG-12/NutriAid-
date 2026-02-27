// AboutPage.js

import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './App.css';
import img1 from './Nutriaid.png';
import img2 from './img2.jpg';
import img3 from './img3.jpg';
import why from './why.jpg';

const AboutPage = () => {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">About NutriAid</h2>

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

      {/* About Content */}
      <div className="card p-4 shadow-sm">
        <p>
          🌿 <strong>NutriAid</strong> is your personal nutrition assistant powered by AI.
        </p>
        <p>
          It helps you predict potential nutritional deficiencies based on your symptoms, diet habits, and lifestyle —
          and suggests <strong>natural, vegetarian-friendly remedies</strong> to help you heal.
        </p>
        <p>
          The system is smart, fast, and student-built. Just log in, enter your details, and let NutriAid guide your way to better health.
        </p>
        <p>
          You can also visualize your data with charts 📊, and download your full report as a PDF 📄.
        </p>
        <p className="text-muted text-end">Built using Django, React, and Machine Learning 💻🧠</p>
      </div>

        {/* Why NutriAid  */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src={why}
            alt="Why NutriAid"
            className="img-fluid rounded"
          />
        </div>
        <div className="col-md-6">
          <h3>Why NutriAid?</h3>
          <p>
            Many people experience symptoms daily without realizing they're caused by nutritional
            deficiencies. NutriAid uses a trained Machine Learning model to predict your deficiency
            based on your symptoms — and provides natural, vegetarian-friendly remedies that are safe
            and easy to follow.
          </p>
        </div>
      </div>

      {/* Fun Facts */}
      <div className="fun-facts-section mb-5 p-4 rounded" style={{ backgroundColor: '#f0f8ff' }}>
        <h4 className="mb-4 text-center" style={{ color: '#ff6347' }}>🍎 Did You Know?</h4>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">☀️ <strong>1 in 3 people</strong> worldwide are deficient in Vitamin D — even in sunny places!</li>
          <li className="list-group-item">🧠 Iron deficiency affects brain function — not just energy!</li>
          <li className="list-group-item">🌿 Magnesium powers over <strong>300 body reactions</strong> — but most skip it.</li>
          <li className="list-group-item">🥛 Calcium supports <strong>muscles & nerves</strong> — not just bones!</li>
          <li className="list-group-item">🍌 Vitamin B12 issues can cause <strong>confusion and numbness</strong> — and go unnoticed.</li>
          <li className="list-group-item">☀️ Just <strong>15 minutes of sunlight</strong> a day boosts Vitamin D naturally!</li>
        </ul>
      </div>

      {/* Our Vision  */}
      <div className="vision-box text-center mx-auto p-5 mb-5 shadow">
        <h4 className="mb-4 fw-bold" style={{ color: '#ffffff' }}>🌱 Our Vision</h4>
        <p className="mb-0 text-light" style={{ fontSize: '1.1rem' }}>
          In a world filled with screens, stress, and shortcuts — health often gets ignored.
          <br />
          At <strong>NutriAid</strong>, we believe in making nutrition smart, personal, and natural.<br/>
          By blending data science with the power of natural remedies, we dream of a world where people stop guessing their health — and start understanding it.
          <br /><br />
          A healthier future should be simple — and we're building it, one prediction at a time.
        </p>
      </div>
    </div>

  );
};

export default AboutPage;
