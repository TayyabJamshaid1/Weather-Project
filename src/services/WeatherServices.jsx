// services/weatherService.js
import axios from 'axios';

// Mock data that matches your app's expected structure
const mockWeatherData = {
  "coord": {"lon": 126.9778, "lat": 37.5683},
  "weather": [{"id": 800, "main": "Clear", "description": "clear sky", "icon": "01d"}],
  "main": {
    "temp": 22, 
    "feels_like": 21, 
    "temp_min": 20, 
    "temp_max": 24, 
    "pressure": 1013, 
    "humidity": 65
  },
  "visibility": 10000,
  "wind": {"speed": 3.6, "deg": 120},
  "clouds": {"all": 0},
  "sys": {"country": "KR", "sunrise": 1730324400, "sunset": 1730365200},
  "name": "Seoul",
  "cod": 200
};

const mockForecastData = {
  "list": [
    {
      "dt": 1730341200,
      "main": {"temp": 22, "temp_min": 20, "temp_max": 24, "humidity": 65},
      "weather": [{"main": "Clear", "description": "clear sky"}]
    },
    {
      "dt": 1730352000,
      "main": {"temp": 23, "temp_min": 21, "temp_max": 25, "humidity": 60},
      "weather": [{"main": "Clouds", "description": "few clouds"}]
    },
    {
      "dt": 1730362800,
      "main": {"temp": 21, "temp_min": 19, "temp_max": 22, "humidity": 70},
      "weather": [{"main": "Clear", "description": "clear sky"}]
    },
    {
      "dt": 1730373600,
      "main": {"temp": 19, "temp_min": 18, "temp_max": 20, "humidity": 75},
      "weather": [{"main": "Clear", "description": "clear sky"}]
    },
    {
      "dt": 1730384400,
      "main": {"temp": 18, "temp_min": 17, "temp_max": 19, "humidity": 80},
      "weather": [{"main": "Clear", "description": "clear sky"}]
    },
    {
      "dt": 1730395200,
      "main": {"temp": 20, "temp_min": 19, "temp_max": 21, "humidity": 70},
      "weather": [{"main": "Clouds", "description": "scattered clouds"}]
    },
    {
      "dt": 1730406000,
      "main": {"temp": 22, "temp_min": 21, "temp_max": 23, "humidity": 65},
      "weather": [{"main": "Clouds", "description": "broken clouds"}]
    },
    {
      "dt": 1730416800,
      "main": {"temp": 24, "temp_min": 22, "temp_max": 25, "humidity": 60},
      "weather": [{"main": "Clear", "description": "clear sky"}]
    }
  ],
  "city": {
    "name": "Seoul",
    "country": "KR",
    "timezone": 32400
  }
};

// Define generateWeeklyForecast function BEFORE it's used
const generateWeeklyForecast = () => {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const baseTemp = 22;
  
  return days.map((day, index) => ({
    dt: Math.floor(Date.now() / 1000) + (index * 86400),
    main: {
      temp: baseTemp + index - 2,
      temp_min: baseTemp + index - 4,
      temp_max: baseTemp + index,
      humidity: 60 + (index * 3)
    },
    weather: [{
      main: index % 3 === 0 ? 'Clear' : index % 3 === 1 ? 'Clouds' : 'Rain',
      description: index % 3 === 0 ? 'clear sky' : index % 3 === 1 ? 'few clouds' : 'light rain'
    }]
  }));
};

export const weatherService = {
  getCurrentWeather: async (city = 'Seoul') => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Return mock data with the searched city name
      return {
        ...mockWeatherData,
        name: city,
        main: {
          ...mockWeatherData.main,
          temp: 20 + Math.floor(Math.random() * 10), // Random temp between 20-30
          humidity: 60 + Math.floor(Math.random() * 20) // Random humidity
        }
      };
    } catch (error) {
      console.warn('Using mock weather data');
      return {
        ...mockWeatherData,
        name: city
      };
    }
  },

  getForecast: async (city = 'Seoul') => {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Return mock forecast data
      const weeklyData = generateWeeklyForecast();
      return {
        list: [...mockForecastData.list, ...weeklyData.slice(4)], // Combine hourly and daily
        city: {
          name: city,
          country: "KR"
        }
      };
    } catch (error) {
      console.warn('Using mock forecast data');
      const weeklyData = generateWeeklyForecast();
      return {
        list: [...mockForecastData.list, ...weeklyData.slice(4)],
        city: {
          name: city,
          country: "KR"
        }
      };
    }
  }
};