import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import "chart.js/auto";
import testData from "./data/testData.json";

const Dashboard = () => {
  const [satellite, setSatellite] = useState("");
  const [time, setTime] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  // Extract unique satellite names
  const satellites = Array.from(new Set(testData.map(d => d.satellite_id)));

  // Filter data when satellite or time changes
  useEffect(() => {
    let data = testData;

    if (satellite) {
      data = data.filter(d => d.satellite_id === satellite);
    }

    if (time) {
      // Keep only exact matches (you could improve to nearest timestamp)
      data = data.filter(d => d.timestamp.includes(time));
    }

    setFilteredData(data);
  }, [satellite, time]);

  // Get latest values for cards
  const latest = filteredData[filteredData.length - 1] || {};
  const orbitError = latest.pos_error_m || 0;
  const clockError = latest.clock_error_ns || 0;

  // Prepare chart data
  const orbitData = {
    labels: filteredData.map(d => d.timestamp),
    datasets: [
      {
        label: "Orbit Error",
        data: filteredData.map(d => d.pos_error_m),
        fill: false,
        borderColor: "#facc15",
        backgroundColor: "#facc15",
        tension: 0.2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  const clockData = {
    labels: filteredData.map(d => d.timestamp),
    datasets: [
      {
        label: "Clock Error",
        data: filteredData.map(d => d.clock_error_ns),
        fill: false,
        borderColor: "#3b82f6",
        backgroundColor: "#3b82f6",
        tension: 0.2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden">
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

      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold mb-6 text-yellow-400">
          GNSS Dashboard
        </h1>

        {/* Satellite & Time Selection */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <select
            className="p-2 rounded bg-gray-800 text-white border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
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

          <input
            type="datetime-local"
            className="p-2 rounded bg-gray-800 text-white border border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-gray-800 p-4 rounded-lg shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Satellite</p>
            <p className="text-lg">{satellite || "-"}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Time</p>
            <p className="text-lg">{time || "-"}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Orbit Error</p>
            <p className="text-lg">{orbitError.toFixed(3)}</p>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-xl text-center hover:scale-105 transition-transform duration-300">
            <p className="font-semibold text-yellow-400">Clock Error</p>
            <p className="text-lg">{clockError.toFixed(3)}</p>
          </div>
        </div>

        {/* Graphs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-800 p-4 rounded-lg shadow-xl">
            <h2 className="font-semibold mb-2 text-yellow-400">Orbit Error</h2>
            <Line data={orbitData} />
          </div>
          <div className="bg-gray-800 p-4 rounded-lg shadow-xl">
            <h2 className="font-semibold mb-2 text-yellow-400">Clock Error</h2>
            <Line data={clockData} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
