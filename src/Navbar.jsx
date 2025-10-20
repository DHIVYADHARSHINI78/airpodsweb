
import React, { useState } from "react";
import { Globe, Search, ShoppingBag, Menu, X } from "lucide-react";
import { FaHeadphonesAlt, FaMusic } from "react-icons/fa";
import { MdCompareArrows } from "react-icons/md";
import { IoExtensionPuzzleOutline } from "react-icons/io5";
import logo from "./assets/logo.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    "Store",
    "Mac",
    "iPad",
    "iPhone",
    "Watch",
    "Vision",
    "AirPods",
    "TV & Home",
    "Entertainment",
    "Accessories",
    "Support",
  ];

  return (
    <header className="w-full bg-white text-gray-800">
    
      <div className="bg-gray-100 text-sm py-2 px-4 flex flex-wrap justify-between items-center border-b border-gray-200">
        <p className="text-gray-600 text-center sm:text-left">
          Choose another country or region to see content specific to your location and shop online.
        </p>
        <div className="flex items-center gap-2 mt-2 sm:mt-0">
          <Globe className="w-4 h-4" />
          <select className="border border-gray-300 rounded px-2 py-1 text-sm">
            <option>India</option>
            <option>United States</option>
            <option>Japan</option>
            <option>Germany</option>
          </select>
          <button className="bg-black text-white text-sm px-3 py-1 rounded">
            Continue
          </button>
        </div>
      </div>

    
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto relative">
    
   <img src={logo} alt="" className="w-10 h-10"/>

        <div className="text-2xl font-semibold"></div>

     
        <ul className="hidden md:flex items-center gap-10 text-sm text-black">
          {navItems.map((item) => (
            <li key={item} className="hover:text-gray-700 cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>

        <div className="flex gap-4 items-center">
          <Search className="w-5 h-10 cursor-pointer" />
          <ShoppingBag className="w-5 h-5 cursor-pointer" />

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute top-16 left-0 w-full bg-white border-t border-gray-200 shadow-md md:hidden z-50">
            <ul className="flex flex-col items-center py-4 space-y-4 text-gray-800 text-sm">
              {navItems.map((item) => (
                <li
                  key={item}
                  className="hover:text-black cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

     
      <section className="bg-gray-50 py-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-700">
            <div className="flex flex-col items-center cursor-pointer hover:text-black">
              <FaHeadphonesAlt className="text-4xl mb-1" />
              <p>AirPods</p>
            </div>

            <div className="flex flex-col items-center cursor-pointer hover:text-black">
              <FaHeadphonesAlt className="text-4xl mb-1 " />
              <p>
                AirPods Pro <span className="text-xs text-red-500">New</span>
              </p>
            </div>

            <div className="flex flex-col items-center cursor-pointer hover:text-black">
              <MdCompareArrows className="text-4xl mb-1" />
              <p>Compare</p>
            </div>

            <div className="flex flex-col items-center cursor-pointer hover:text-black">
              <IoExtensionPuzzleOutline className="text-4xl mb-1" />
              <p>Accessories</p>
            </div>

            <div className="flex flex-col items-center cursor-pointer hover:text-black">
              <FaMusic className="text-4xl mb-1" />
              <p>Apple Music</p>
            </div>
          </div>

          <p className="text-sm mt-4">
            Buy AirPods Pro 3 and get 3 months of Apple Fitness+ and Apple Music
            free.{" "}
            <span className="text-blue-500 cursor-pointer">Buy &gt;</span>
          </p>
        </div>
      </section>
    </header>
  );
};

export default Navbar;



