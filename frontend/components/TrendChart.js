import { Line } from "react-chartjs-2"

export default function TrendChart({ data }) {

  if (!data) return null

  const chartData = {
    labels: ["Day1","Day2","Day3","Day4","Day5","Day6","Day7"],
    datasets: [
      {
        label: "Heat Risk Trend",
        data: Array(7).fill(data.heat_risk_score),
      }
    ]
  }

  return (
    <div className="bg-gray-900 p-6 rounded-2xl mt-6">
      <Line data={chartData} />
    </div>
  )
}