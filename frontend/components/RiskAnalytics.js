import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js"

import { Bar, Line } from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

export default function RiskAnalytics() {

  const barData = {
    labels: ["Safe", "Caution", "Dangerous"],
    datasets: [
      {
        label: "Number of Areas",
        data: [5, 8, 4],
        backgroundColor: ["#10B981", "#F59E0B", "#EF4444"]
      }
    ]
  }

  const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Average Risk Score",
        data: [30, 35, 45, 55, 70, 60],
        borderColor: "#10B981",
        backgroundColor: "#10B981",
        tension: 0.4
      }
    ]
  }

  const options = {
    plugins: {
      legend: {
        labels: { color: "#ffffff" }
      }
    },
    scales: {
      x: {
        ticks: { color: "#ccc" }
      },
      y: {
        ticks: { color: "#ccc" }
      }
    }
  }

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">Risk Analytics</h2>

      <div className="grid grid-cols-2 gap-8">

        <div className="bg-[#121821] p-6 rounded-2xl border border-gray-800">
          <h3 className="mb-4 text-lg">Heat Risk Trend Over Last 7 Days</h3>
          <Bar data={barData} options={options} />
        </div>

        <div className="bg-[#121821] p-6 rounded-2xl border border-gray-800">
          <h3 className="mb-4 text-lg">Risk Trend</h3>
          <Line data={lineData} options={options} />
        </div>

      </div>
    </div>
  )
}