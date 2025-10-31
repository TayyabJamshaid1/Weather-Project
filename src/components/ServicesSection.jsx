import Digital from "../assets/digital.png";
import ArrowRight from "../assets/arrowRight.png";
import Bulb from "../assets/bulb.png";
import Speaker from "../assets/speaker.png";

const ServicesSection = () => {
  return (
    <section className="h-auto xl:h-[750px] w-full flex flex-col xl:flex-row overflow-hidden ">
      <div className="basis-[40%] pt-5 xl:pl-[10%] flex flex-col justify-center items-center xl:items-start px-4 sm:px-0">
        <h2 className="text-3xl font-bold text-[#00AE6B] mb-2 text-center xl:text-left">
          Social Media Marketing{" "}
        </h2>
        <h2 className="text-2xl font-bold text-white mb-2 text-center xl:text-left">
          Amplify Your Brand's Online Impact{" "}
        </h2>
        <p className="text-lg text-[#D3D3D3]  leading-relaxed text-center xl:text-left px-5 sm:px-0">
          Transform Your Social MediaPresence into a Powerful Marketing Asset
          with Our Expert Solutions
        </p>
        <button className=" bg-[#053D39] text-white w-45 h-13  rounded-full border-2 border-[#00AE6B] font-medium text-lg flex justify-center items-center my-7 xl:my-0 xl:mt-7">
          See more <img src={ArrowRight} className="w-10 h-3 object-contain" />
        </button>
      </div>
      <div className="basis-[60%] flex flex-col xl:flex-row justify-end items-center overflow-visible relative">
        {/* Button positioned absolutely behind the circle */}
        <button className="xl:hidden bg-[#053D39] text-white w-[70%] h-[80px] xl:h-[100px] rounded-full border-2 border-[#00AE6B] font-medium text-lg z-10 flex justify-center items-center">
          <img src={Digital} className="w-17 h-17 pr-5 object-contain" />
          Digital Marketing{" "}
        </button>

        {/* Responsive Circle with different shadows */}
        {/* Small shadow for screens below lg */}
        <div
          className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] xl:w-[500px] xl:h-[500px] rounded-full border-5 border-[#00AE6B]  xl:translate-x-[80%] z-12 my-32 xl:my-0 xl:hidden bg-[#011A26]"
          style={{
            boxShadow: "0 0 60px 30px rgba(0, 174, 107, 0.4)",
          }}
        ></div>
        <div className="xl:hidden w-full flex justify-center flex-wrap gap-5 px-2">
          <button className=" text-[#BBBBBB] flex justify-center items-center">
            <img src={Speaker} className="w-9 h-9 pr-2 object-contain" />
            Paid Campus{" "}
          </button>
          <button className=" text-[#BBBBBB] flex justify-center items-center">
            <img src={Digital} className="w-9 h-9 pr-2 object-contain" />
            Branding Services{" "}
          </button>
          <button className=" text-[#BBBBBB] flex justify-center items-center">
            <img src={Bulb} className="w-9 h-9 pr-2 object-contain" />
            Social Media{" "}
          </button>
          <button className=" text-[#BBBBBB] flex justify-center items-center">
            <img src={Digital} className="w-9 h-9 pr-2 object-contain" />
            Creative Product{" "}
          </button>
        </div>

        {/* Digital Marketing Button for large screens - Positioned relative to the container */}
        <button className="hidden xl:flex absolute w-[700px] bg-[#053D39] text-white  h-[100px] rounded-full border-2 border-[#00AE6B] font-medium text-lg z-14 justify-center items-center right-[-60px]  top-1/2 -translate-y-1/2">
          <img src={Digital} className="w-17 h-17 pr-5 object-contain" />
          Digital Marketing{" "}
        </button>

        {/* Large shadow for lg screens and above */}
        <div
          className="hidden xl:block w-[500px] h-[500px] rounded-full border-5 border-[#00AE6B] bg-[#011A26] translate-x-[80%] z-15"
          style={{
            boxShadow: "0 0 140px 72px rgba(0, 174, 107, 0.4)",
          }}
        >
          <button className=" text-[#BBBBBB] flex items-center">
            <img src={Speaker} className="w-9 h-9 pr-5 object-contain" />
            Paid Campus{" "}
          </button>

          <button className=" text-[#BBBBBB] flex items-center absolute top-[113px] left-[-200px]">
            <img src={Digital} className="w-9 h-9 pr-5 object-contain" />
            Branding Services{" "}
          </button>
          <button className=" text-[#BBBBBB] flex items-center absolute bottom-[94px] left-[-200px]">
            <img src={Digital} className="w-9 h-9 pr-5 object-contain" />
            Social Media{" "}
          </button>
          <button className=" text-[#BBBBBB] flex items-center absolute bottom-0 left-[-10]">
            <img src={Bulb} className="w-9 h-9 pr-5 object-contain" />
            Creative Product{" "}
          </button>
        </div>
      </div>
    </section>
  );
};
export default ServicesSection;
