import { useState } from "react"

export default function Settings() {

  const [email, setEmail] = useState("")
  const [notifications, setNotifications] = useState(true)

  return (
    <div className="text-white max-w-2xl">

      <h2 className="text-3xl font-bold mb-6">
        Settings
      </h2>

      <div className="bg-[#121821] p-8 rounded-2xl border border-gray-800 space-y-6">

        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full p-3 rounded-lg bg-[#0e131a] border border-gray-700 text-white"
          />
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-300">
            Enable Notifications
          </span>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 rounded-full transition ${
              notifications ? "bg-emerald-500" : "bg-gray-600"
            }`}
          />
        </div>

        <button className="bg-emerald-600 hover:bg-emerald-500 px-6 py-2 rounded-lg transition">
          Save Changes
        </button>

      </div>

    </div>
  )
}