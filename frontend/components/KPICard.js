export default function KPICard({ title, value, color }) {
  return (
    <div className="bg-[#121821] rounded-2xl p-6 shadow-lg border border-gray-800 hover:scale-[1.02] transition-all duration-300">

      <div className={`h-1 w-full rounded-t-xl mb-4 ${color}`} />

      <h4 className="text-gray-400 text-sm">{title}</h4>
      <p className="text-3xl font-bold mt-3 text-white">{value}</p>

    </div>
  )
}