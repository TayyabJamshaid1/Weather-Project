import ReelFeel from "../assets/reelFeel.png";
import Wind from "../assets/wind.png";
import Uv from "../assets/uv.png";
import RainyCloud from "../assets/rainyCloud.png";

const AirConditions = ({ weatherData }) => {
  const mainData = weatherData?.main;
  const windData = weatherData?.wind;
  const weatherCondition = weatherData?.weather?.[0];

  // Calculate UV Index (simplified - you might want to use a proper UV API)
  const calculateUVIndex = () => {
    // This is a simplified calculation
    const hour = new Date().getHours();
    if (hour >= 10 && hour <= 16) return 5; // Higher during midday
    return 3; // Lower during other times
  };

  // Calculate chance of rain based on weather condition
  const calculateChanceOfRain = () => {
    if (weatherCondition?.main === "Rain") return 80;
    if (weatherCondition?.main === "Drizzle") return 40;
    if (weatherCondition?.main === "Thunderstorm") return 90;
    if (weatherCondition?.main === "Snow") return 20;
    return 0;
  };

  return (
    <div
      className="h-auto w-full my-5 rounded-lg py-5 px-5 relative"
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.12) 10%, rgba(255,255,255,0.08) 50%)",
      }}
    >
      <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row justify-between items-center">
        <h3 className="text-2xl text-white text-center sm:text-left font-bold">
          AIR CONDITIONS
        </h3>
        <button className="lg:flex w-[157px] h-11 bg-[#00AE6B]/75 text-white justify-center rounded-full items-center text-xl font-bold">
          See More
        </button>
      </div>
      
      <div className="w-full h-17 flex flex-col sm:flex-row justify-between items-center mt-4">
        <div className="w-50 sm:w-[157px] h-full flex sm:flex-col justify-between items-center sm:items-start">
          <div className="flex items-center">
            <img src={ReelFeel} className="h-5 pr-2" alt="Real feel" />
            <h1 className="text-lg text-[#BBBBBB]">Real feel</h1>
          </div>
          <div className="relative pl-5">
            {/* <div className="h-2 w-2 rounded-full border-2 border-white absolute left-10 sm:left-11"></div> */}
            <h1 className="text-[12px] sm:text-lg font-bold text-white">
              {mainData ? Math.round(mainData.feels_like) : "--"}°
            </h1>
          </div>
        </div>
        
        <div className="w-50 sm:w-[157px] h-full flex sm:flex-col justify-between items-center sm:items-start">
          <div className="flex items-center">
            <img src={Wind} className="h-5 pr-2" alt="Wind" />
            <h1 className="text-lg text-[#BBBBBB]">Wind</h1>
          </div>
          <h1 className="text-[12px] sm:text-lg font-bold text-white pl-7">
            {windData ? `${windData.speed} KM/H` : "-- KM/H"}
          </h1>
        </div>
      </div>
      
      <div className="w-full h-17 flex flex-col sm:flex-row justify-between items-center mt-7">
        <div className="w-50 sm:w-[157px] h-full flex sm:flex-col justify-between items-center sm:items-start">
          <div className="flex items-center">
            <img src={RainyCloud} className="h-5 pr-2" alt="Chance of rain" />
            <h1 className="text-lg text-[#BBBBBB]">Chance to Rain</h1>
          </div>
          <h1 className="text-[12px] sm:text-lg font-bold text-white pl-5">
            {weatherData ? `${calculateChanceOfRain()}%` : "--%"}
          </h1>
        </div>
        
        <div className="w-50 sm:w-[157px] h-full flex sm:flex-col justify-between items-center sm:items-start">
          <div className="flex items-center">
            <img src={Uv} className="h-5 pr-2" alt="UV Index" />
            <h1 className="text-lg text-[#BBBBBB]">UV Index</h1>
          </div>
          <h1 className="text-[12px] sm:text-lg font-bold text-white pl-7">
            {weatherData ? calculateUVIndex() : "--"}
          </h1>
        </div>
      </div>
    </div>
  );
};
export default AirConditions;