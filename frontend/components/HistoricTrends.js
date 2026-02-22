export default function HistoricTrends() {
  return (
    <div className="text-white">

      <h2 className="text-3xl font-bold mb-6">
        Historic Trends
      </h2>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-[#121821] p-6 rounded-2xl border border-gray-800 hover:scale-[1.02] transition">
          <h3 className="text-lg mb-2">Trend Analysis</h3>
          <p className="text-gray-400 text-sm">
            View long-term heat risk patterns over time.
          </p>
        </div>

        <div className="bg-[#121821] p-6 rounded-2xl border border-gray-800 hover:scale-[1.02] transition">
          <h3 className="text-lg mb-2">Seasonal Patterns</h3>
          <p className="text-gray-400 text-sm">
            Analyze summer peak and winter low variations.
          </p>
        </div>

        <div className="bg-[#121821] p-6 rounded-2xl border border-gray-800 hover:scale-[1.02] transition">
          <h3 className="text-lg mb-2">Data Archive</h3>
          <p className="text-gray-400 text-sm">
            Access historical environmental datasets.
          </p>
        </div>

      </div>

      <div className="mt-10 bg-[#121821] p-10 rounded-2xl border border-gray-800 text-center">
        <h3 className="text-xl font-semibold mb-2">
          Advanced Trend Visualization Coming Soon
        </h3>
        <p className="text-gray-400">
          AI-powered predictive climate modeling will be available here.
        </p>
      </div>

    </div>
  )
}