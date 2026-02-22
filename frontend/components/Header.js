export default function Header() {
  return (
    <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-[#0b0f14]">

      <div className="flex items-center gap-3">
        <h1 className="text-xl font-semibold">
          Urban Heat Risk Intelligence System
        </h1>
      </div>

      <button className="bg-emerald-600 hover:bg-emerald-500 transition px-4 py-2 rounded-lg">
        Login
      </button>

    </div>
  )
}