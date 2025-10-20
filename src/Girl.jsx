

import React from "react";
import girl from "./assets/girl.jpg";

export default function Girl() {
  return (
    <section
      className="relative  w-full min-h-screen object-fit flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${girl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

   
      <div className="relative z-10 px-6 sm:px-12 md:px-20 max-w-3xl flex flex-col gap-4 animate-fadeIn">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight md:leading-snug">
          AirPods 4
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300">
          Iconic. Now supersonic.
        </p>
        <p className="text-sm sm:text-base md:text-lg text-gray-400">
          Starting at ₹12,900.00* &nbsp;|&nbsp; With Active Noise Cancellation ₹17,900.00*
        </p>

       
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-4">
          <button className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-transform transform hover:scale-105 duration-300">
            Learn more
          </button>
          <button className="border border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white hover:text-black transition-transform transform hover:scale-105 duration-300">
            Buy
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

