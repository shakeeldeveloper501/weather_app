// Weather condition ke hisaab se icon name return karne ke liye
export const getWeatherIcon = (weather) => {
  const iconMap = {
    Clear: "Sun",
    Clouds: "Cloud",
    Rain: "CloudRain",
    Drizzle: "CloudDrizzle",
    Thunderstorm: "CloudLightning",
    Snow: "CloudSnow",
    Mist: "CloudFog",
    Fog: "CloudFog",
    Haze: "CloudFog",
    Dust: "Wind",
    Sand: "Wind",
    Ash: "Wind",
    Squall: "Wind",
    Tornado: "Tornado",
  };

  return iconMap[weather?.main] || "Cloud";
};

// Temperature ko format karne aur unit convert karne ke liye
export const formatTemperature = (temp, unit) => {
  if (unit === "F") {
    return Math.round((temp * 9) / 5 + 32);
  }
  return Math.round(temp);
};

// Unix timestamp ko Time (HH:MM AM/PM) mein convert karne ke liye
export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Unix timestamp ko Date (Mon, Jan 01) mein convert karne ke liye
export const formatDate = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

// Wind degree (0-360) ko direction names (N, NE, etc.) mein convert karne ke liye
export const getWindDirection = (deg) => {
  const directions = [
    "N", "NNE", "NE", "ENE", 
    "E", "ESE", "SE", "SSE", 
    "S", "SSW", "SW", "WSW", 
    "W", "WNW", "NW", "NNW"
  ];
  
  // Is logic ko mukammal karne ke liye ye formula use karein:
  const index = Math.round(deg / 22.5) % 16;
  return directions[index];
};