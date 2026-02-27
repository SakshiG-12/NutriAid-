import React, { useState } from 'react';
import axios from 'axios';
import html2pdf from 'html2pdf.js';


const PredictorPage = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [diet, setDiet] = useState('');
  const [lifestyle, setLifestyle] = useState('');
  const [prediction, setPrediction] = useState('');
  const [remedy, setRemedy] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSymptomChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, option => option.value);
    setSymptoms(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction('');
    setRemedy('');

    try {
      const response = await axios.post('http://localhost:8000/predictor/predict/', {
          symptoms,
          diet,
          lifestyle
        },{
          headers: { 'Content-Type': 'application/json' },
          withCredentials: true  
        }
      );

      const data = response.data;
      setPrediction(data.prediction);
      setRemedy(data.remedy);
    } catch (error) {
        console.error('Prediction failed:', error);
      } finally {
      setLoading(false);
    }
  };

  const handleDoctorRedirect = () => {
    window.open('https://www.practo.com/consult', '_blank');
  };

  const generatePDF = () => {
    const element = document.getElementById("pdf-content");
    if (!element) {
      console.error("PDF content element not found!");
      return;
    }

    const opt = {
      margin: 0,
      filename: `NutriAid_Report_${new Date().toLocaleDateString()}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  };


  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">NutriAid - Deficiency Predictor</h2>
      <form className="card p-4 shadow" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Select Symptoms (Multiple)</label>
          <select
            className="form-select"
            multiple
            value={symptoms}
            onChange={handleSymptomChange}
            required
          >
            <option value="fatigue">Fatigue</option>
            <option value="hair loss">Hair Loss</option>
            <option value="muscle weakness">Muscle Weakness</option>
            <option value="pale skin">Pale Skin</option>
            <option value="numbness">Numbness</option>
            <option value="dizziness">Dizziness</option>
            <option value="irritability">Irritability</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Select Diet</label>
          <select
            className="form-select"
            value={diet}
            onChange={(e) => setDiet(e.target.value)}
            required
          >
            <option value="">-- Choose Diet Type --</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="form-label">Select Lifestyle</label>
          <select
            className="form-select"
            value={lifestyle}
            onChange={(e) => setLifestyle(e.target.value)}
            required
          >
            <option value="">-- Choose Lifestyle --</option>
            <option value="sedentary">Sedentary</option>
            <option value="moderate">Moderate</option>
            <option value="active">Active</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          {loading ? 'Predicting...' : 'Predict Deficiency'}
        </button>
      </form>


      {prediction && (
        <>
          <div id="pdf-content" style={{
              visibility: "hidden",
              position: "absolute",
              top: "0",
              left: "0",
              zIndex: "-1",
              width: "210mm",   // A4 width for better layout
              minHeight: "297mm", // A4 height
              padding: "20px",
              backgroundColor: "white",  // white background to avoid transparent pdf
            }} >
            <h2>NutriAid Prediction Report</h2>
            <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
            <p><strong>Symptoms:</strong> {symptoms.join(', ')}</p>
            <p><strong>Diet:</strong> {diet}</p>
            <p><strong>Lifestyle:</strong> {lifestyle}</p>
            <p><strong>Predicted Deficiency:</strong> {prediction}</p>
            <p><strong>Natural Remedies:</strong></p>
            <ul>
              {String(remedy).split('. ').map((item, index) =>
                item.trim() ? <li key={index}>{item}</li> : null
              )}
            </ul>
          </div>

          <div className="alert alert-success mt-4">
            <h5>Predicted Deficiency: <strong>{prediction}</strong></h5>
            {remedy ? (
              <p><strong>Recommended Remedy:</strong> {remedy}</p>
            ) : (
              <p><strong>No specific remedy found.</strong></p>
            )}

            <button onClick={generatePDF} className="btn btn-success mt-2 me-2">
              Download Report as PDF
            </button>

            <button onClick={handleDoctorRedirect} className="btn btn-danger mt-2">
              Consult a Doctor
            </button>
          </div>
        </>
      )}

    </div>
  );
};

export default PredictorPage;
