
import './App.css'

import { Search, Cloud, Wind, Droplets, Eye, Gauge, MapPin, Calendar } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
  <div className="max-w-4xl mx-auto">
    
    <div className="text-center mb-8">
      <h1 className="text-4xl mb-2">Weather Dashboard</h1>
      <p className="text-gray-600">
        Real-time weather using async/await & Promise.all()
      </p>
      <span className="inline-block mt-2 px-3 py-1 text-sm bg-gray-200 rounded">
        UI Only - Portfolio Version
      </span>
    </div>

    {/* Search Section */}
    <div className="mb-6 p-6 bg-white rounded-xl shadow">
      <div className="flex gap-2">
        <input
          placeholder="Enter city name..."
          className="flex-1 px-3 py-2 border rounded"
          disabled
        />
        <button className="px-4 py-2 bg-gray-300 rounded flex items-center" disabled>
          Search
        </button>
      </div>

      <div className="mt-4">
        <p className="text-sm text-gray-600 mb-2">Recent Searches:</p>
        <div className="flex gap-2 flex-wrap">
          {["London", "Tokyo", "New York", "Paris"].map((search, idx) => (
            <span key={idx} className="px-2 py-1 bg-gray-200 rounded text-sm">
              {search}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Current Weather */}
    <div className="mb-6 p-6 bg-white rounded-xl shadow">
      <div className="flex items-center gap-2 mb-4 font-semibold text-lg">
        📍 San Francisco, US
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="flex items-center gap-4">
          <span className="text-6xl">☀️</span>
          <div>
            <div className="text-5xl">22°C</div>
            <p className="text-gray-600">Feels like 24°C</p>
            <p className="capitalize text-gray-700 mt-1">Sunny</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Humidity</p>
            <p>65%</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Wind Speed</p>
            <p>12 km/h</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Visibility</p>
            <p>10 km</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Pressure</p>
            <p>1013 hPa</p>
          </div>
        </div>
      </div>
    </div>

    {/* 5-Day Forecast */}
    <div className="p-6 bg-white rounded-xl shadow">
      <div className="flex items-center gap-2 mb-4 font-semibold text-lg">
        📅 5-Day Forecast
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { day: "Mon", icon: "☀️", temp: 23, desc: "Sunny" },
          { day: "Tue", icon: "⛅", temp: 21, desc: "Partly Cloudy" },
          { day: "Wed", icon: "☁️", temp: 19, desc: "Cloudy" },
          { day: "Thu", icon: "🌧️", temp: 17, desc: "Rainy" },
          { day: "Fri", icon: "☀️", temp: 24, desc: "Sunny" },
        ].map((day, idx) => (
          <div key={idx} className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="mb-2">{day.day}</p>
            <span className="text-3xl">{day.icon}</span>
            <p className="text-2xl my-2">{day.temp}°C</p>
            <p className="text-sm text-gray-600">{day.desc}</p>
          </div>
        ))}
      </div>
    </div>

  </div>
</div>
  );
}
export default App;
