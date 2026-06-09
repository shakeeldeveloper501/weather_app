import React from 'react'
import * as LucideIcons from "lucide-react";
import { Calendar } from "lucide-react";
import { formatDate, formatTemperature, getWeatherIcon } from '../utils/weatherutils';

function WeatherForcast({forecast, unit}) {
    const dailtyForecast = forecast.list.reduce((acc, item)=>{
        const date = new Date(item.dt * 1000).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
    })
    if(!acc[date]){
        acc[date] = item
    }
    return acc;
    }, {})
    const dailyItems = Object.values(dailtyForecast).slice(0,5);
  return (
    <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl">
          <div className="flex items-center gap-2 mb-6 text-white font-semibold text-lg">
            <Calendar size={18} /> 5-Day Forecast
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {dailyItems.map((day, index) => {
                const iconName  = getWeatherIcon(day.weather[0]);
                const IconComponent = LucideIcons[iconName] || LucideIcons.Cloud;
                return (
                    <div
                key={index}
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/20 border border-white/20 hover:-translate-y-1 hover:bg-white/30 transition"
              >
                <div className="flex items-center gap-4">
                    <div>
                <IconComponent size={30} className="text-gray-200" />
                </div>
                <div >
                <p className="text-white font-medium">{index === 0 ? "Today" : formatDate(day.dt)}</p>
                <p className="text-sm text-white/70">{day.weather[0].description}</p>
                </div>
                </div>
                <div>
                <p className="text-sm font-semibold text-white">{formatTemperature(day.main.temp_max, unit)}°</p>
                <p className="text-[12px]  text-gray-300">{formatTemperature(day.main.temp_min, unit)}°</p>
                </div>
              </div>
                )
            })}
          </div>
        </div>
  )
}

export default WeatherForcast
