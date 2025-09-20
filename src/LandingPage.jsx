// src/LandingPage.jsx
import React from "react";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">
      <h1 className="text-5xl font-bold mb-4 text-yellow-400">
        GNSS Error Prediction
      </h1>
      <p className="text-center mb-6 px-4">
        Predict satellite orbit and clock errors with AI/ML for precise GNSS applications.
      </p>
      <Link
        to="/dashboard"
        className="px-6 py-3 bg-yellow-400 text-black rounded font-semibold hover:bg-yellow-500 transition"
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default LandingPage;
