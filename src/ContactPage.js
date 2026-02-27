// src/ContactPage.js
import React from 'react';

function ContactPage() {
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Contact Us</h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <p>If you have any questions, suggestions, or feedback, feel free to reach out to us!</p>

          <ul className="list-unstyled mt-4">
            <li><strong>Email:</strong> nutri.aid.help@gmail.com</li>
            <li><strong>Phone:</strong> +91-9876543210</li>
            <li><strong>Address:</strong> LJ University Campus, India</li>
          </ul>

          <div className="mt-4">
            <p><strong>Follow us on:</strong></p>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="btn btn-outline-primary me-2">Instagram</a>
            <a href="https://www.linkedin.com/sakshigoswami-11" target="_blank" rel="noreferrer" className="btn btn-outline-info me-2">LinkedIn</a>
            <a href="https://www.github.com/SakshiG-12" target="_blank" rel="noreferrer" className="btn btn-outline-dark">GitHub</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
