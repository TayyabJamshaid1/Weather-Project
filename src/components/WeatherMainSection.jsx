import Cloud from "../assets/Cloud.png";  //if cloudy show it
import LargeSun from "../assets/largeSun.png"; //if sunny show it
import RainyCloud from "../assets/rainyCloud.png"; //if raining ,show it
import Stream from "../assets/stream.png";//if storm,show it
import AirConditions from "./AirConditions";
import TodayForecast from "./TodayForeCast";

const WeatherMainSection = ({ weatherData, hourlyForecast }) => {
  // Helper function to get weather icon based on condition
  const getWeatherIcon = (weatherId) => {
    if (weatherId >= 200 && weatherId < 300) return Stream; // Thunderstorm
    if (weatherId >= 300 && weatherId < 600) return RainyCloud; // Drizzle/Rain
    if (weatherId >= 600 && weatherId < 700) return Cloud; // Snow (using cloud as fallback)
    if (weatherId >= 700 && weatherId < 800) return Cloud; // Atmosphere (mist, smoke, haze, etc.)
    if (weatherId === 800) return LargeSun; // Clear
    if (weatherId > 800) return Cloud; // Clouds (801-804: few, scattered, broken, overcast)
    return LargeSun; // Default
  };

  const currentWeather = weatherData?.weather?.[0];
  const mainData = weatherData?.main;
  
  // Calculate chance of rain based on weather condition and pop (probability of precipitation)
  const chanceOfRain = currentWeather ? 
    (weatherData?.pop * 100) || 
    (currentWeather.main === "Rain" || currentWeather.main === "Drizzle" ? 80 : 
     currentWeather.main === "Thunderstorm" ? 90 : 0) 
    : 0;

  // Get the appropriate weather icon
  const weatherIcon = currentWeather ? 
    getWeatherIcon(currentWeather.id) : 
    LargeSun; // Default icon when no data

  return (
    <div className="w-full h-full lg:w-[95%] sm:mx-auto lg:mr-[5%] lg:ml-0">
      {/**Weather section */}
      <div className="h-auto sm:h-43 w-full flex flex-col sm:flex-row justify-between items-center">
        <div className="flex flex-col justify-between h-full">
          <div>
            <h1 className="text-center sm:text-left text-4xl sm:text-2xl lg:text-4xl font-bold text-white">
              {weatherData ? weatherData.name : "Search for a city"}
            </h1>
            <h1 className="text-center py-1.5 sm:py-0 sm:text-left text-2xl sm:text-xl lg:text-2xl text-[#BBBBBB]">
              {currentWeather ? 
                `${currentWeather.description} • Chance of rain: ${Math.round(chanceOfRain)}%` : 
                "Enter a city name"
              }
            </h1>
          </div>
          <div className="relative text-center sm:text-left">
            <h1 className="text-2xl lg:text-4xl font-bold text-white">
              {mainData ? Math.round(mainData.temp) : "--"}°
            </h1>
          </div>
        </div>
        <div className="h-full pt-10 pb-2 sm:py-0">
          <img 
            src={weatherIcon} 
            className="h-[170px]" 
            alt={currentWeather ? currentWeather.description : "Weather icon"}
          />
        </div>
      </div>
      {/**Today weather section */}
      <TodayForecast hourlyForecast={hourlyForecast} />

      {/**Current Situation */}
      <AirConditions weatherData={weatherData} />
    </div>
  );
};
export default WeatherMainSection;