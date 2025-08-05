import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import React, { useEffect, useState } from "react";
import axios from "axios";

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ParticleChart = () => {
  const [chartData, setChartData] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/particles")
      .then((res) => {
        const labels = res.data.map(row => row.Timestamp);
        const values = res.data.map(row => parseFloat(row["2.5µm"])); // <-- fix here

        setChartData({
          labels: labels,
          datasets: [
            {
              label: "PM2.5 Readings",
              data: values,
              borderColor: "rgba(75,192,192,1)",
              backgroundColor: "rgba(75,192,192,0.2)",
              fill: true,
              tension: 0.4,
              pointRadius: 2,
            },
          ],
        });
      })
      .catch(err => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          PM2.5 Particle Data (Real-time)
        </h2>
        {chartData.labels ? (
          <Line data={chartData} />
        ) : (
          <p className="text-center text-gray-500">Loading data...</p>
        )}
      </div>
    </div>
  );
};

export default ParticleChart;
