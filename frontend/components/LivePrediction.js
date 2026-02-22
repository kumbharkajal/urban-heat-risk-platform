import { useState } from "react"
import axios from "axios"

export default function LivePrediction() {
  const [temperature, setTemperature] = useState("")
  const [humidity, setHumidity] = useState("")
  const [windSpeed, setWindSpeed] = useState("")
  const [uvIndex, setUvIndex] = useState("")
  const [cloud, setCloud] = useState("")
  const [feelsLike, setFeelsLike] = useState("")
  const [result, setResult] = useState(null)

  const handlePredict = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8000/predict",
        {
          temperature: Number(temperature),
          humidity: Number(humidity),
          wind_speed: Number(windSpeed),
          uv_index: Number(uvIndex),
          cloud: Number(cloud),
          feels_like: Number(feelsLike)
        }
      )

      setResult(response.data)
    } catch (error) {
      console.error(error)
      alert("Prediction failed. Check backend.")
    }
  }

  return (
    <div className="bg-[#0f172a] p-8 rounded-2xl shadow-2xl border border-gray-800 w-full max-w-2xl">

      <h2 className="text-2xl font-semibold text-white mb-6">
        Live Heat Risk Prediction
      </h2>

      {/* GRID INPUTS */}
      <div className="grid grid-cols-2 gap-4">

        <Input label="Temperature (°C)" value={temperature} setValue={setTemperature} />
        <Input label="Humidity (%)" value={humidity} setValue={setHumidity} />
        <Input label="Wind Speed (m/s)" value={windSpeed} setValue={setWindSpeed} />
        <Input label="UV Index" value={uvIndex} setValue={setUvIndex} />
        <Input label="Cloud Coverage (%)" value={cloud} setValue={setCloud} />
        <Input label="Feels Like (°C)" value={feelsLike} setValue={setFeelsLike} />

      </div>

      {/* BUTTON */}
      <button
        onClick={handlePredict}
        className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-400 text-black font-semibold hover:scale-[1.02] transition-all duration-200"
      >
        Predict Heat Risk
      </button>

      {/* RESULT */}
      {result && (
        <div className="mt-6 p-6 bg-[#111827] rounded-xl border border-gray-700 text-center">

          <p className="text-gray-400 text-sm">
            Predicted Heat Risk Score
          </p>

          <p className="text-4xl font-bold text-white mt-2">
            {result.heat_risk_score.toFixed(1)} / 100
          </p>

          <p className={`mt-3 text-lg font-semibold ${
            result.risk_level === "High"
              ? "text-red-400"
              : result.risk_level === "Moderate"
              ? "text-yellow-400"
              : "text-emerald-400"
          }`}>
            {result.risk_level} Risk
          </p>

        </div>
      )}

    </div>
  )
}

function Input({ label, value, setValue }) {
  return (
    <div className="flex flex-col">
      <label className="text-gray-400 text-sm mb-1">
        {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="bg-[#1e293b] text-white px-4 py-2 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
      />
    </div>
  )
}