import "./App.css";
import { Search, MapPin, Calendar } from "lucide-react";
import TempratureToggle from "./components/tempratureToggle";

function App() {
  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,#0ea5e9,#2563eb,#4f46e5)] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-center items-end gap-3 mb-10">
          <span className="text-4xl">⛅</span>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Weather App
          </h1>
        </div>

        {/* SEARCH */}
        <div className="mb-6 p-4 rounded-2xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-xl">
          <form>
          <div className="flex items-center gap-2">
            <input
              placeholder="Search for any city worlwide......"
              className="flex-1 px-4 py-2.5 rounded-xl bg-white/80  text-gray-800  placeholder:text-gray-500 focus:ring-2 focus:ring-white outline-none"
            />

            <button className="px-5 py-3 rounded-xl bg-white text-blue-600 font-semibold hover:scale-105 transition">
              <Search size={18} />
            </button>
            <TempratureToggle/>
          </div>
          </form>
        </div>

        {/* CURRENT WEATHER */}


        <div className="mb-6 p-6 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl">
        {/* <div className="p-6 text-center text-white space-y-5">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-gray-400 border-t-white mx-auto">
          </div>
            <p>Search Cities....</p>
        </div> */}
          <div className="flex items-center gap-2 mb-6 text-white font-semibold text-lg">
            <MapPin size={18} /> Multan
          </div>

          <div className="grid md:grid-cols-2 gap-8 text-white">
            {/* LEFT */}
            <div className="flex items-center gap-6">
              <span className="text-7xl">☀️</span>

              <div>
                <div className="text-6xl font-bold">
                  22<span className="text-3xl">°C</span>
                </div>
                <p className="text-white/70">Feels like 24°C</p>
                <p className="text-yellow-300 font-medium mt-1">Sunny</p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                ["Humidity", "65%"],
                ["Wind Speed", "12 km/h"],
                ["Visibility", "10 km"],
                ["Pressure", "1013 hPa"],
              ].map(([label, value], i) => (
                <div
                  key={i}
                  className="bg-white/20 p-4 rounded-xl border border-white/20"
                >
                  <p className="text-white/70">{label}</p>
                  <p className="font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FORECAST */}
        <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl">
          <div className="flex items-center gap-2 mb-6 text-white font-semibold text-lg">
            <Calendar size={18} /> 5-Day Forecast
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { day: "Mon", icon: "☀️", temp: 23, desc: "Sunny" },
              { day: "Tue", icon: "⛅", temp: 21, desc: "Partly Cloudy" },
              { day: "Wed", icon: "☁️", temp: 19, desc: "Cloudy" },
              { day: "Thu", icon: "🌧️", temp: 17, desc: "Rainy" },
              { day: "Fri", icon: "☀️", temp: 24, desc: "Sunny" },
            ].map((day, idx) => (
              <div
                key={idx}
                className="text-center p-4 rounded-2xl bg-white/20 border border-white/20 hover:-translate-y-1 hover:bg-white/30 transition"
              >
                <p className="text-white font-medium">{day.day}</p>
                <span className="text-3xl my-2 block">{day.icon}</span>
                <p className="text-xl font-bold text-white">{day.temp}°C</p>
                <p className="text-sm text-white/70">{day.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
