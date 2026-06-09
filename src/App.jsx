import "./App.css";
import { Search, MapPin, Calendar } from "lucide-react";
import TempratureToggle from "./components/tempratureToggle";
import { useWeather } from "./hooks/useWeather";
import SearchBar from "./components/SearchBar";
import ErrorMessage from "./components/ErrorMessage";
import WeatherCard from "./components/weatherCard";
import WeatherForcast from "./components/weatherForcast";

function App() {
  const {
    currentWeather,
    forecast,
    loading,
    error,
    unit,
    fetchWeatherByCity,
    fetchWeatherByLocation,
    toggleUnit,
  } = useWeather();

  const handleRetry = ()=>{
    if(currentWeather){
      fetchWeatherByCity(currentWeather.name)
    } else {
      fetchWeatherByCity("New York")
    }
  }

  return (
    <div className="relative min-h-screen bg-[linear-gradient(135deg,#0ea5e9,#2563eb,#4f46e5)] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-center items-end gap-3 mb-10">
          <span className="text-4xl">⛅</span>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Weather App
          </h1>
        </div>

        {/* SEARCH */}
        <div className="relative  z-50 flex flex-col sm:flex-row gap-2 mb-6 p-4 rounded-2xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-xl ">
          <SearchBar
            onSearch={fetchWeatherByCity}
            onLocationSearch={fetchWeatherByLocation}
            loading={loading}
          />
          <TempratureToggle unit={unit} onToggle={toggleUnit} />
        </div>

        {/* CURRENT WEATHER */}

        <div className="relative">
          {loading && (
            <div className="p-6 text-center text-white space-y-5">
              <div className="animate-spin rounded-full h-10 w-10 border-2 border-gray-400 border-t-white mx-auto"></div>
              <p>Search Cities....</p>
            </div>
          )}
          {error && !loading && (
            <ErrorMessage message={error} onRetry={handleRetry}/>
          )}
          {currentWeather && !loading && (
            <div className="grid gap-2">
              <div>
                <WeatherCard weather={currentWeather} unit={unit} />
                </div>
              <div>
              {forecast && <WeatherForcast forecast={forecast} unit={unit} />}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
