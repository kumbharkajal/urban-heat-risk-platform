import { useState } from "react"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"
import DashboardOverview from "../components/DashboardOverview"
import HeatMapSection from "../components/HeatMapSection"
import LivePrediction from "../components/LivePrediction"
import RiskAnalytics from "../components/RiskAnalytics"
import HistoricTrends from "../components/HistoricTrends"
import Settings from "../components/Settings"
import Dashboard from "../components/Dashboard"

export default function Home() {

  const [active, setActive] = useState("Dashboard Overview")
  const [locationData, setLocationData] = useState(null)

  const renderContent = () => {
    switch (active) {
        case "Dashboard Overview":
        return <DashboardOverview />
        case "Heat Risk Map":
        return <HeatMapSection setLocationData={setLocationData} />
        case "Live Prediction":
        return <LivePrediction />
        case "Risk Analytics":
        return <RiskAnalytics />
        case "Historic Trends":
        return <HistoricTrends />
        case "Settings":
        return <Settings />
        case "Dashboard Overview":
        return <Dashboard />
        default:
        return <DashboardOverview />
    }
  }

  return (
    <div className="flex">

      <Sidebar active={active} setActive={setActive} />

      <div className="flex-1">

        <Header />

        <div className="p-8">
          {renderContent()}
        </div>

      </div>

    </div>
  )
}