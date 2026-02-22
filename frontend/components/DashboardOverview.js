import KPICard from "./KPICard"

export default function DashboardOverview() {
  return (
    <div>
     <h2 className="text-3xl font-bold mb-6 text-white">
        Dashboard Overview
    </h2>
      <div className="grid grid-cols-4 gap-6">

        <KPICard
          title="Average Risk Score"
          value="48"
          color="bg-emerald-500"
        />

        <KPICard
          title="High Risk Zones"
          value="5"
          color="bg-red-500"
        />

        <KPICard
          title="Moderate Zones"
          value="8"
          color="bg-orange-500"
        />

        <KPICard
          title="Green Cover Index"
          value="0.62"
          color="bg-emerald-400"
        />

      </div>
    </div>
  )
}