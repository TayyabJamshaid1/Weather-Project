import Cloud from "../assets/Cloud.png";
import LargeSun from "../assets/largeSun.png";
import RainyCloud from "../assets/rainyCloud.png";
import Stream from "../assets/stream.png";

const TodayForecast = ({ hourlyForecast }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      hour12: true 
    });
  };

  const getWeatherIcon = (weatherId) => {
    if (weatherId >= 200 && weatherId < 300) return Stream;
    if (weatherId >= 300 && weatherId < 600) return RainyCloud;
    if (weatherId >= 600 && weatherId < 700) return Cloud;
    if (weatherId >= 700 && weatherId < 800) return Cloud;
    if (weatherId === 800) return LargeSun;
    if (weatherId > 800) return Cloud;
    return LargeSun;
  };

  // If no hourly forecast data, show the static layout
  if (!hourlyForecast || hourlyForecast.length === 0) {
    return (
      <div
        className="h-auto w-full my-5 rounded-lg py-5"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.12) 10%, rgba(255,255,255,0.08) 50%)",
        }}
      >
        <h3 className="text-2xl text-[#BBBBBB] ml-5 mb-3 text-center sm:text-left font-bold ">
          TODAY FORECAST
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 lg:gap-0 items-stretch justify-items-center">
          {[1, 2, 3, 4, 5, 6, 7].map((item, index) => (
            <div key={index} className="flex flex-col items-center w-full h-full py-2">
              <h3 className="text-lg text-[#BBBBBB] mb-4 h-6 flex items-center">--:--</h3>
              <div className={`flex flex-col items-center justify-center flex-1 w-full px-2 ${
                index < 6 ? 'lg:border-r-2 border-[#00AE6B33]' : ''
              }`}>
                {/* Fixed aspect ratio container */}
                <div className="h-20 w-20 flex items-center justify-center mb-4">
                  <img 
                    src={Cloud} 
                    className="max-h-full max-w-full object-contain" 
                    alt="Weather" 
                  />
                </div>
                <div className="h-8 flex items-center justify-center">
                  <h1 className="text-xl font-bold text-white">--</h1>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-auto w-full my-5 rounded-lg py-5"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.12) 10%, rgba(255,255,255,0.08) 50%)",
      }}
    >
      <h3 className="text-2xl text-[#BBBBBB] ml-5 mb-3 text-center sm:text-left font-bold ">
        TODAY FORECAST
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 lg:gap-0 items-stretch justify-items-center">
        {hourlyForecast.map((hour, index) => (
          <div key={index} className="flex flex-col items-center w-full h-full py-2">
            <h3 className="text-lg text-[#BBBBBB] mb-4 h-6 flex items-center">
              {formatTime(hour.dt)}
            </h3>
            <div className={`flex flex-col items-center justify-center flex-1 w-full px-2 ${
              index < hourlyForecast.length - 1 ? 'lg:border-r-2 border-[#00AE6B33]' : ''
            }`}>
              {/* Fixed aspect ratio container */}
              <div className="h-20 w-20 flex items-center justify-center mb-4">
                <img 
                  src={getWeatherIcon(hour.weather[0].id)} 
                  className="max-h-full max-w-full object-contain" 
                  alt={hour.weather[0].description}
                />
              </div>
              <div className="h-8 flex items-center justify-center">
                <h1 className="text-xl font-bold text-white">
                  {Math.round(hour.main.temp)}°
                </h1>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodayForecast;