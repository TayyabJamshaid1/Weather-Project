import React, { useState } from "react";
import logo from "../assets/logo.svg";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
const Navbar = ({ active, setActive, openMenu, setOpenMenu }) => {
  const menuItems = [
    "Home",
    "About",
    "Services",
    "Cases",
    "Latest",
    "Contactus",
  ];

  return (
    <nav
      className="backdrop-blur-xl fixed top-0 left-0 w-full z-50 h-24 border-b border-white/20"
      style={{
        background:
          "linear-gradient(to bottom, #00AE6B33 25%, rgba(255,255,255,0.12) 75%, rgba(255,255,255,0.08) 100%)",
      }}
    >
      <div className="w-[90%] mx-auto flex justify-between items-center h-25">
        {/* Logo */}
        <img src={logo} className="w-[83px] h-[53px] object-contain" />

        {/* Desktop Menu */}
        <ul className="hidden lg:flex px-6 bg-[#224145] h-14 items-center text-white gap-6 rounded-full">
          {menuItems.map((item) => (
            <li
              key={item}
              onClick={() => setActive(item)}
              className={`relative cursor-pointer transition-all text-xl ${
                active === item ? "text-[#00AE6B]" : "text-white"
              }`}
            >
              {item}

              {active === item && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-[3px] w-12 bg-white">
                  {/* <span className="absolute left-[-18px] top-1/2 -translate-y-1/2 h-[2px] w-4 bg-white"></span>
                  <span className="absolute right-[-18px] top-1/2 -translate-y-1/2 h-[2px] w-4 bg-white"></span> */}
                </span>
              )}
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button className="hidden lg:flex w-[182px] h-[53px] bg-[#00AE6B]/75 text-white justify-center rounded-full items-center border-2 border-[#03FF9E]">
          Get in Touch
        </button>

        {/* Mobile Menu Button */}
        {!openMenu && (
          <button
            className="lg:hidden text-white text-3xl"
            onClick={() => setOpenMenu(true)}
          >
            <HiMenuAlt3 />
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="fixed inset-0   flex flex-col items-center pt-35 gap-10 transition-all ">
          <button
            className="absolute top-10 right-6 text-white text-3xl"
            onClick={() => setOpenMenu(false)}
          >
            <IoClose />
          </button>

          {menuItems.map((item) => (
            <h2
              key={item}
              onClick={() => {
                setActive(item);
                setOpenMenu(false);
              }}
              className="text-white text-2xl font-medium "
            >
              {item}
            </h2>
          ))}

          <button className="bg-[#00AE6B] text-white px-10 h-[53px] rounded-full border-2 border-[#03FF9E] text-xl">
            Get in Touch
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
