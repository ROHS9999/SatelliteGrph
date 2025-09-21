import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import testData from "./data/testData.json";

const Dashboard = () => {
  const [satellite, setSatellite] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  const satellites = Array.from(new Set(testData.map((d) => d.satellite_id)));

  useEffect(() => {
    let data = testData;
    if (satellite) data = data.filter((d) => d.satellite_id === satellite);
    setFilteredData(data);
  }, [satellite]);

  const latest = filteredData[filteredData.length - 1] || {};
  const orbitError = latest.pos_error_m || 0;
  const clockError = latest.clock_error_ns || 0;

  const orbitData = {
    labels: filteredData.map((d) => d.timestamp),
    datasets: [
      {
        label: "Orbit Error",
        data: filteredData.map((d) => d.pos_error_m),
        borderColor: "#facc15",
        backgroundColor: "#facc15",
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const clockData = {
    labels: filteredData.map((d) => d.timestamp),
    datasets: [
      {
        label: "Clock Error",
        data: filteredData.map((d) => d.clock_error_ns),
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        tension: 0.3,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  return (
    <div className="min-h-screen text-white relative overflow-hidden">
      {/* Video background */}
      <video
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
        poster="/space-poster.jpg" // optional fallback image
      >
        <source src="/dashboard4.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay for readability */}
      <div className="video-overlay"></div>

      {/* Twinkling stars */}
      {Array.from({ length: 50 }).map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
            animationDuration: `${Math.random() * 3 + 2}s`,
          }}
        ></div>
      ))}

      <div className="container mx-auto p-8 relative z-10">
        {/* Page title */}
        <h1 className="text-5xl font-extrabold mb-8 text-yellow-400 text-center drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]">
          GNSS Dashboard
        </h1>

        {/* Filters */}
        <div className="flex gap-4 mb-8 flex-wrap justify-center">
          <select
            className="p-3 rounded bg-gray-800 text-white border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={satellite}
            onChange={(e) => setSatellite(e.target.value)}
          >
            <option value="">Select Satellite</option>
            {satellites.map((sat, idx) => (
              <option key={idx} value={sat}>
                {sat}
              </option>
            ))}
          </select>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl text-center hover:scale-105 hover:shadow-yellow-400/40 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Satellite</p>
            <p className="text-lg">{satellite || "-"}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl text-center hover:scale-105 hover:shadow-yellow-400/40 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Orbit Error</p>
            <p className="text-lg">{orbitError.toFixed(3)}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl text-center hover:scale-105 hover:shadow-yellow-400/40 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Clock Error</p>
            <p className="text-lg">{clockError.toFixed(3)}</p>
          </div>
        </div>

        {/* Graphs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
            <h2 className="font-semibold mb-3 text-yellow-400">Orbit Error</h2>
            <Line data={orbitData} />
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl">
            <h2 className="font-semibold mb-3 text-yellow-400">Clock Error</h2>
            <Line data={clockData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
