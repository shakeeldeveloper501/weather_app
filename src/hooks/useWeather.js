import { useEffect, useState } from "react";
import {
  getCurrentWeather,
  getCurrentWeatherByCords,
  getWeatherForecast,
} from "../services/weatherAPI";

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState("C");

  const fetchWeatherByCity = async (city) => {
    try {
      const [weatherData, forecast] = await Promise.all([
        getCurrentWeather(city),
        getWeatherForecast(city),
      ]);
      setCurrentWeather(weatherData);
      setForecast(forecast);
    } catch (eror) {
      setError(
        eror instanceof Error ? eror.message : "Failed to fetch weather data",
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByLocation = async () => {
    if (!navigator.geolocation) {
      setError("GeoLocation is not supported");
    }
    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const [latitue, longitude] = position.coords;
          const weatherData = await getCurrentWeatherByCords(
            latitue,
            longitude,
          );
          setCurrentWeather(weatherData);
          const forecastData = await getWeatherForecast(weatherData.name);
          setForecast(forecastData);
        } catch (eror) {
          setError(
            eror instanceof Error
              ? eror.message
              : "Failed to fetch weather data",
          );
        } finally {
          setLoading(false);
        }
      },
      (eror) => {
        setError("unable to get location");
        setLoading(false);
      },
    );
  };
  const toggleUnit = () => {
    setUnit(unit === "C" ? "F" : "C");
  };
  useEffect(() => {
    fetchWeatherByCity("New York");
  }, []);
  return {
    currentWeather,
    forecast,
    loading,
    error,
    unit,
    fetchWeatherByCity,
    fetchWeatherByLocation,
    toggleUnit,
  };
};
   