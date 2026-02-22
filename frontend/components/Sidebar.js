import {
  LayoutDashboard,
  Map,
  Zap,
  BarChart3,
  TrendingUp,
  Settings
} from "lucide-react"

const menu = [
  { name: "Dashboard Overview", icon: LayoutDashboard },
  { name: "Heat Risk Map", icon: Map },
  { name: "Live Prediction", icon: Zap },
  { name: "Risk Analytics", icon: BarChart3 },
  { name: "Historic Trends", icon: TrendingUp },
  { name: "Settings", icon: Settings }
]

export default function Sidebar({ active, setActive }) {
  return (
    <div className="w-64 bg-[#0e131a] border-r border-gray-800 min-h-screen p-6">

      <div className="flex items-center mb-8">
        <div className="bg-emerald-500 text-black font-bold rounded-full w-10 h-10 flex items-center justify-center">
          UH
        </div>
      </div>

      <ul className="space-y-3">
        {menu.map((item) => (
          <li
            key={item.name}
            onClick={() => setActive(item.name)}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200
              ${active === item.name
                ? "bg-emerald-900/40 text-emerald-400"
                : "hover:bg-gray-800"
              }`}
          >
            <item.icon size={18} />
            {item.name}
          </li>
        ))}
      </ul>

      <div className="absolute bottom-4 text-xs text-gray-500">
        v1.0.0
      </div>

    </div>
  )
}