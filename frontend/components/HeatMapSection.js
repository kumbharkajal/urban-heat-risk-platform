"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import axios from "axios"
import { fetchWeather } from "../utils/weather"
import "leaflet/dist/leaflet.css"

const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import("react-leaflet").then(m => m.TileLayer), { ssr: false })
const Circle = dynamic(() => import("react-leaflet").then(m => m.Circle), { ssr: false })
const Popup = dynamic(() => import("react-leaflet").then(m => m.Popup), { ssr: false })

export default function HeatMapSection() {
  const [location, setLocation] = useState(null)
  const [riskData, setriskData] = useState(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords

      setLocation([latitude, longitude])

      const weather = await fetchWeather(latitude, longitude)

      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        weather
      )

      setriskData({ ...response.data, ...weather })
    })
  }, [])

  if (!location) return <div className="text-white">Loading map...</div>

    const getColor = () => {
    if (!riskData || !riskData.heat_risk_score) return "#10B981"

    const score = riskData.heat_risk_score

    if (score > 70) return "#EF4444"
    if (score > 40) return "#F59E0B"
    return "#10B981"
    }

  return (
    <MapContainer
      center={location}
      zoom={12}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {riskData && (
        <Circle
          center={location}
          radius={2000}
          pathOptions={{ color: getColor(), fillOpacity: 0.4 }}
        >
          <Popup>
            <div>
              <p><b>Heat Risk Score:</b> {riskData.heat_risk_score.toFixed(1)}</p>
              <p><b>Risk Level:</b> {riskData.risk_level}</p>
              <p><b>Temperature:</b> {riskData.temperature}°C</p>
              <p><b>Humidity:</b> {riskData.humidity}%</p>
            </div>
          </Popup>
        </Circle>
      )}
    </MapContainer>
  )
}