export default function DashboardCards({ data }) {

  if (!data) return null

  return (
    <div className="grid grid-cols-4 gap-6">

      <Card title="Heat Risk Score" value={data.heat_risk_score} />
      <Card title="Risk Level" value={data.risk_level} />
      <Card title="Temperature" value={`${data.temperature} °C`} />
      <Card title="Humidity" value={`${data.humidity} %`} />

    </div>
  )
}

function Card({ title, value }) {
  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-2xl shadow-lg border border-gray-700">
      <h3 className="text-gray-400 text-sm">{title}</h3>
      <p className="text-2xl font-bold mt-2 text-cyan-400">{value}</p>
    </div>
  )
}