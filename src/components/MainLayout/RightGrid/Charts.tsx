import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  ChartOptions,
} from "chart.js";
import Box from "@mui/material/Box";

ChartJS.register(LineElement, PointElement, CategoryScale, LinearScale, Tooltip, Legend);

const Charts: React.FC = () => {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Income",
        data: [35, 35, 18, 45, 45, 45, 20],
        borderColor: "#a119fb",
        backgroundColor: "#a119fb",
        pointBackgroundColor: "#a119fb",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4, // smooth line
      },
      {
        label: "Expense",
        data: [10, 25, 15, 25, 20, 10, null],
         borderColor: "#16903c",
        backgroundColor: "#16903c",
        pointBackgroundColor: "#16903c",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        tension: 0.4,
         borderDash: [3, 1],
      },
    ],
  };

  const options: ChartOptions<"line"> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: "nearest",
    intersect: true,
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: "#fff",
      titleColor: "#2a2233",
      bodyColor: "#2a2233",
      borderColor: "#ddd",
      borderWidth: 1,
      padding: 10,
      titleFont: { family: "Montserrat", size: 15, weight: 600 },
  bodyFont: { family: "Montserrat", size: 13, weight: 600},
      displayColors: true,
      usePointStyle: true,
      callbacks: {
        title: (context) => context[0].dataset.label,
        label: (context) => `$${context.raw}`,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#2a2233",
        font: { family: "Montserrat", size: 13, weight: 600 },
      },
      grid: { display: false },
    },
    y: {
      afterBuildTicks: (axis) => {
        axis.ticks = [9, 18, 27, 36, 45].map(v => ({ value: v }));
      },
      ticks: {
        callback: (value: string | number) => `${value}$`,
        color: "#2a2233",
        font: { family: "Montserrat", size: 13, weight: 600 },
      },
      grid: { color: "#eee" },
      border: { display: false },
    },
  },
};

  return (
    <Box
      sx={{
        mt: 3,
        bgcolor: "#fff",
        borderRadius: 3,
        p: 2,
        // Width: "100%",
        // minWidth: 400,
        // maxWidth: "100%",
        height: 250,
        minHeight: 150,
      }}
    >
      <Line width={250}  data={data} options={options} />
    </Box>
  );
};

export default Charts;
