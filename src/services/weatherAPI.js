const API_Key = "11db791eb0adb5c00b52b75d59af5fe7";
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

export const getCurrentWeather = async (city) => { 
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_Key}&units=metric`,
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`city ${city} not found`);
      } else if (response.status === 401) {
        throw new Error(`Invalid API key`);
      }
      else {
       throw new Error("Weather service is unavailable");
     }
    }

    const data = await response.json();
    if (!data.dt) {
      data.dt = Math.floor(Date.now() / 1000);
    }
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error");
    }
    throw error;
  }
};

export const getCurrentWeatherByCords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_Key}&units=metric`,
    );

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error(`Invalid API key`);
      } } else {
      throw new Error("Weather service is unavailable");
    }

    const data = await response.json();
    if (!data.dt) {
      data.dt = Math.floor(Date.now() / 1000);
    }
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error");
    }
  }
};

export const getWeatherForecast = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_Key}&units=metric`,
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`city ${city} not found`);
      } else if (response.status === 401) {
        throw new Error(`Invalid API key`);
      } else {
        throw new Error("Weather service is unavailable");
      }
      }

    return await response.json();
    
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error");
    }
    throw error;
  }
};


export const searchCities = async (query) => {
  try {
    const response = await fetch(
      `${GEO_URL}/direct?q=${query}&limit=5&appid=${API_Key}`,
    );

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error(`Invalid API key`);
      } 
      else {
        throw new Error("Weather service is unavailable");
      }
    } 

    const data = await response.json()

    return data.map((city)=>({
    name: city.name,
    lat:city.lat,
    lon:city.lon,
    country:city.country,
    state:city.state || "",
    }))
    
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch")) {
      throw new Error("Network error");
    }
    throw error;
  }
};