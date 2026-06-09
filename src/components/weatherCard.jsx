import {
  MapPin,
  Eye,
  Wind,
  Droplets,
  Gauge,
  Sunrise,
  Sunset,
  Thermometer,
} from "lucide-react";
import React from "react";
import { formatTemperature, formatTime, getWeatherIcon } from "../utils/weatherutils";
import * as LucideIcons from "lucide-react";

function WeatherCard({ weather, unit }) {
  const iconName = getWeatherIcon(weather.weather[0]);
  const IconComponent = LucideIcons[iconName] || LucideIcons.Cloud;

  const WeatherStats = [
    {
      icon: Eye,
      label: "Visibility",
      value: `${(weather.visibility / 1000).toFixed(1)} km`,
      color: "text-blue-300",
    },
    {
      icon: Wind,
      label: "Wind Speed",
      value: `${weather.wind.speed.toFixed(1)} m/s`,
      color: "text-green-300",
    },
    {
      icon: Droplets,
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      color: "text-cyan-300",
    },
    {
      icon: Gauge,
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
      color: "text-purple-300",
    },
    {
      icon: Thermometer,
      label: "Feels Like",
      value: `${formatTemperature(weather.main.feels_like, unit)}°${unit}`,
      color: "text-orange-300",
    },
  ];

  return (
    <div className="z-10  p-6 rounded-3xl  bg-white/20 border border-white/30 shadow-2xl">
      <div className="flex justify-between">
        <div className="flex items-center gap-4 mb-6 text-white font-semibold text-lg ">
          <MapPin size={18} />
          <div>
            <h2>{weather.name}</h2>
            <p className="text-sm text-gray-200 font-normal">
              {weather.sys.country}
            </p>
          </div>
        </div>
        <div className="text-right text-sm text-gray-300 space-y-1">
          <p>
            {new Date(weather.dt * 1000).toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </p>
          <p>
            {new Date(weather.dt * 1000).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8 text-white">
        <div className="flex items-center gap-6">
          <IconComponent className="size-15 drop-shadow-2xl" />
          <div>
            <div className="text-6xl font-bold">
              {formatTemperature(weather.main.temp)}
              <span className="text-3xl">°{unit}</span>
            </div>
            <p className="text-white/70">{weather.weather[0].description}</p>
            <div>
              <span>H: {formatTemperature(weather.main.temp_max, unit)}°</span>
              <span className="pl-4">
                L: {formatTemperature(weather.main.temp_min, unit)}°
              </span>
            </div>
            <p className="text-yellow-300 font-medium mt-1">Sunny</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          {WeatherStats.map((stat, index) => (
            <div
              key={index}
              className="bg-white/20 p-4 rounded-xl border border-white/20"
            >
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <p className="font-semibold text-white">{stat.label}</p>
              <p className="font-semibold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white/20 p-4 rounded-xl border border-white/20">
          <p className="font-semibold text-white">Sunrise</p>
          <p className="font-semibold text-white">{formatTime(weather.sys.sunrise)}</p>
        </div>
        <div className="bg-white/20 p-4 rounded-xl border border-white/20">
          <p className="font-semibold text-white">Sunset</p>
          <p className="font-semibold text-white">{formatTime(weather.sys.sunset)}</p>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
