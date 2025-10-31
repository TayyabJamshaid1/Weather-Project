import { useState, useEffect } from "react";
import WeatherMainSection from "./WeatherMainSection";
import WeeklyForecast from "./WeeklyForecast";

const WeatherSection = () => {
  const [city, setCity] = useState("Lahore");
  const [weatherData, setWeatherData] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [weeklyForecast, setWeeklyForecast] = useState(null);
  const [loading, setLoading] = useState(false);

  // Process the 5-day/3-hour data into daily forecasts
  const processWeeklyData = (forecastList) => {
    const dailyData = {};

    forecastList.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();

      if (!dailyData[dayKey]) {
        dailyData[dayKey] = {
          date: date,
          temps: [],
          weather: [],
          minTemp: Infinity,
          maxTemp: -Infinity,
        };
      }

      dailyData[dayKey].temps.push(item.main.temp);
      dailyData[dayKey].weather.push(item.weather[0]);

      // Update min/max temps
      dailyData[dayKey].minTemp = Math.min(
        dailyData[dayKey].minTemp,
        item.main.temp_min
      );
      dailyData[dayKey].maxTemp = Math.max(
        dailyData[dayKey].maxTemp,
        item.main.temp_max
      );
    });

    // Convert to array and calculate averages
    return Object.values(dailyData)
      .map((day) => ({
        dayName: day.date.toLocaleDateString("en-US", { weekday: "short" }), // First 3 letters
        date: day.date,
        avgTemp: Math.round(
          day.temps.reduce((a, b) => a + b, 0) / day.temps.length
        ),
        minTemp: Math.round(day.minTemp),
        maxTemp: Math.round(day.maxTemp),
        // Get most frequent weather condition
        weather: getMostFrequentWeather(day.weather),
      }))
      .slice(0, 7); // Get next 7 days
  };

  // Helper function to get most frequent weather condition
  const getMostFrequentWeather = (weatherArray) => {
    const frequency = {};
    weatherArray.forEach((w) => {
      frequency[w.id] = (frequency[w.id] || 0) + 1;
    });

    const mostFrequentId = Object.keys(frequency).reduce((a, b) =>
      frequency[a] > frequency[b] ? a : b
    );

    return weatherArray.find((w) => w.id.toString() === mostFrequentId);
  };

  // Debounced API call
  useEffect(() => {
    if (!city.trim()) return;

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        // Fetch current weather
        const weatherResponse = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=e414ee02256908f26c62ff803fd39161&units=metric`
        );
        const weatherData = await weatherResponse.json();

        if (weatherData.cod === 200) {
          setWeatherData(weatherData);

          // Fetch 5-day forecast for hourly and weekly data
          const forecastResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=e414ee02256908f26c62ff803fd39161&units=metric`
          );
          const forecastData = await forecastResponse.json();

          if (forecastData.cod === "200") {
            // Set hourly forecast (next 7 intervals)
            const next6Hours = forecastData.list.slice(0, 7);
            setHourlyForecast(next6Hours);

            // Process and set weekly forecast
            const weeklyData = processWeeklyData(forecastData.list);
            setWeeklyForecast(weeklyData);
          }
        }
      } catch (error) {
        console.error("Error fetching weather data:", error);
      } finally {
        setLoading(false);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [city]);

  // Loading skeleton component
  const WeatherLoadingSkeleton = () => (
    <div className="w-full h-full animate-pulse">
      <div className="w-full h-43 flex flex-col sm:flex-row justify-between items-center mb-8">
        <div className="flex flex-col space-y-4">
          <div className="h-8 bg-gray-700 rounded w-48"></div>
          <div className="h-6 bg-gray-700 rounded w-36"></div>
          <div className="h-10 bg-gray-700 rounded w-24"></div>
        </div>
        <div className="h-32 w-32 bg-gray-700 rounded-full mt-4 sm:mt-0"></div>
      </div>
      <div className="h-64 bg-gray-700 rounded-lg mb-8"></div>
      <div className="h-48 bg-gray-700 rounded-lg"></div>
    </div>
  );

  const ForecastLoadingSkeleton = () => (
    <div className="w-full h-full animate-pulse">
      <div className="h-8 bg-gray-700 rounded w-32 mb-4"></div>
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="h-20 bg-gray-700 rounded-lg"></div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="h-auto w-[90%] xl:w-[80%] mx-auto">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Search for Cities"
        className="w-full lg:w-[70%] h-14 flex items-center pl-5 text-[#BBBBBB] rounded-md text-xl mb-10 border-2 border-gray-600 focus:border-[#00AE6B] focus:outline-none transition-all duration-300 hover:border-gray-500"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.08) 100%)",
        }}
      />

      {loading && (
        <div className="flex justify-center items-center mb-10">
          <div className="flex flex-col items-center space-y-4">
            {/* Beautiful animated weather loading */}
            <div className="relative">
              <div className="w-20 h-20 border-4 border-[#00AE6B]/30 rounded-full"></div>
              <div className="w-20 h-20 border-4 border-transparent border-t-[#00AE6B] rounded-full animate-spin absolute top-0 left-0"></div>
              <div className="w-12 h-12 border-4 border-[#00AE6B]/20 rounded-full absolute top-4 left-4"></div>
            </div>
            <p className="text-white text-lg font-semibold bg-gradient-to-r from-[#00AE6B] to-emerald-400 bg-clip-text text-transparent">
              Fetching weather data...
            </p>
          </div>
        </div>
      )}

      <div className="w-full h-auto lg:h-[800px] flex flex-col lg:flex-row">
        <div className="basis-[68%]">
          {loading ? (
            <WeatherLoadingSkeleton />
          ) : (
            <WeatherMainSection
              weatherData={weatherData}
              hourlyForecast={hourlyForecast}
            />
          )}
        </div>
        <div className="basis-[32%] mb-5 lg:mb-0">
          {loading ? (
            <ForecastLoadingSkeleton />
          ) : (
            <WeeklyForecast weeklyForecast={weeklyForecast} />
          )}
        </div>
      </div>
    </section>
  );
};

export default WeatherSection;
