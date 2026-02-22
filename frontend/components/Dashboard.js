"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { fetchWeather } from "../utils/weather"

export default function Dashboard() {
  const [riskData, setRiskData] = useState(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords

      const weather = await fetchWeather(latitude, longitude)

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        weather
      )

      setRiskData(response.data)
    })
  }, [])

  if (!riskData) return <div className="text-white">Loading climate data...</div>

  return (
    <div className="text-white">
      <h2 className="text-3xl font-bold mb-6">
        Heat Risk in Your Area
      </h2>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-[#121821] p-6 rounded-2xl">
          <p className="text-gray-400 text-sm">Current Heat Risk Score</p>
          <p className="text-4xl font-bold mt-2">
            {riskData.heat_risk_score}/100
          </p>
        </div>

        <div className="bg-[#121821] p-6 rounded-2xl">
          <p className="text-gray-400 text-sm">Risk Level</p>
          <p className="text-2xl mt-2">
            {riskData.risk_level}
          </p>
        </div>

        <div className="bg-[#121821] p-6 rounded-2xl">
          <p className="text-gray-400 text-sm">Health Advisory</p>
          <p className="mt-2">
            {riskData.risk_level === "High"
              ? "Avoid outdoor exposure during peak hours."
              : riskData.risk_level === "Moderate"
              ? "Stay hydrated and limit prolonged sun exposure."
              : "Heat levels are currently safe."}
          </p>
        </div>

      </div>
    </div>
  )
}