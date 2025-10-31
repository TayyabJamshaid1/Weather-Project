import {
  
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { SiSnapchat } from "react-icons/si";
import { BsTiktok } from "react-icons/bs";
const LandingSection = () => {
  return (
    <section className=" flex items-center justify-center px-4">
      <div className="max-w-4xl mx-auto text-center h-[800px] lg:h-[800px] flex flex-col justify-evenly">
        <h1 className="text-3xl lg:text-5xl font-bold text-white mb-8 leading-tight">
          DO MORE <span className="text-[#00AE6B]">DEALS</span> WITH
        </h1>

        <p className=" text-xl text-white/90 mb-16 leading-relaxed">
          From Strategy To Execution, We Help You Linked. Opportunities And
          Extend
          <br />
          Expenditures Do More With Every Deal
        </p>

        <div className="flex flex-col items-center gap-8">
          <button className="bg-[#053D39] text-white px-16 h-[53px] rounded-full border-2 border-[#03FF9E] font-medium text-lg">
            Connect Now
          </button>

          <div className="flex gap-6 text-white">
            <div className="bg-[#122D35] w-10 h-10 flex justify-center items-center rounded-full border-2 border-white">
              <FaFacebookF className="text-xl cursor-pointer hover:text-[#00AE6B] transition-colors" />
            </div>
            <div className="bg-[#122D35] w-10 h-10 flex justify-center items-center rounded-full border-2 border-white">
              <FaInstagram className="text-xl cursor-pointer hover:text-[#00AE6B] transition-colors" />
            </div>
            <div className="bg-[#122D35] w-10 h-10 flex justify-center items-center rounded-full border-2 border-white">
              <FaLinkedinIn className="text-xl cursor-pointer hover:text-[#00AE6B] transition-colors" />
            </div>
            <div className="bg-[#122D35] w-10 h-10 flex justify-center items-center rounded-full border-2 border-white">
              <SiSnapchat className="text-xl cursor-pointer hover:text-[#00AE6B] transition-colors" />
            </div>
            <div className="bg-[#122D35] w-10 h-10 flex justify-center items-center rounded-full border-2 border-white">
              <BsTiktok className="text-xl cursor-pointer hover:text-[#00AE6B] transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingSection;
