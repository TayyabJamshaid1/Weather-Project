import Cloud from "../assets/Cloud.png";
import LargeSun from "../assets/largeSun.png";
import RainyCloud from "../assets/rainyCloud.png";
import Stream from "../assets/stream.png";

const WeeklyForecast = ({ weeklyForecast }) => {
  // Get weather icon based on condition
  const getWeatherIcon = (weatherId) => {
    console.log(weatherId);
    
    if (weatherId >= 200 && weatherId < 300) return Stream;
    if (weatherId >= 300 && weatherId < 600) return RainyCloud;
    if (weatherId >= 600 && weatherId < 700) return Cloud;
    if (weatherId >= 700 && weatherId < 800) return Cloud;
    if (weatherId === 800) return LargeSun;
    if (weatherId > 800) return Cloud;
    return LargeSun;
  };

  // Static data fallback if no weekly forecast
  const staticWeeklyData = [
    { dayName: "Sun", weather: { id: 800 }, minTemp: 12, maxTemp: 34 },
    { dayName: "Mon", weather: { id: 801 }, minTemp: 14, maxTemp: 32 },
    { dayName: "Tue", weather: { id: 802 }, minTemp: 15, maxTemp: 31 },
    { dayName: "Wed", weather: { id: 803 }, minTemp: 16, maxTemp: 33 },
    { dayName: "Thu", weather: { id: 500 }, minTemp: 17, maxTemp: 30 },
    { dayName: "Fri", weather: { id: 800 }, minTemp: 13, maxTemp: 35 },
    { dayName: "Sat", weather: { id: 804 }, minTemp: 14, maxTemp: 29 }
  ];

  const displayData = weeklyForecast && weeklyForecast.length > 0 ? weeklyForecast : staticWeeklyData;

  return (
    <div
      className="w-full lg:w-[93%] lg:ml-[7%] h-auto lg:h-[calc(100%-4rem)] rounded-lg relative"
      style={{
        background: "linear-gradient(180deg, rgba(255,255,255,0.12) 10%, rgba(255,255,255,0.08) 50%)",
      }}
    >
      <h3 className="w-full text-xl text-[#BBBBBB] absolute sm:left-3 top-3 z-10 font-bold text-center sm:text-left">
        7-DAYS FORECAST
      </h3>

      <div className="w-full h-full grid grid-cols-1 px-3 pt-10">
        {displayData.map((day, index) => (
          <div
            key={index}
            className={`w-full flex justify-between items-center py-4 ${
              index < displayData.length - 1 ? 'border-b-2 border-b-[#00AE6B]' : ''
            }`}
          >
            {/* Left side - Day name */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg text-[#BBBBBB] text-left truncate">
                {index === 0 ? 'TODAY' : day.dayName}
              </h3>
            </div>
            
            {/* Center - Weather icon and day name */}
            <div className="flex items-center justify-center flex-1 min-w-0">
              <img 
                src={getWeatherIcon(day.weather.id)} 
                className="h-10 w-10 object-contain flex-shrink-0" 
                alt={day.weather.description || "Weather icon"}
              />
              <h3 className="text-lg text-white pl-3 truncate">
                {day.dayName}
              </h3>
            </div>
            
            {/* Right side - Temperature */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg text-[#BBBBBB] text-right truncate">
                <span className="text-white">{day.maxTemp}°</span>/{day.minTemp}°
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyForecast;