import React from "react";
import airpods from "./assets/airpods.jpg";

export default function AirpodsShowcase() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen  text-white px-4 text-center">
  
      <img
        src={airpods}
        alt="AirPods"
        className="w-[500px] sm:w-[650px] md:w-[800px] lg:w-[1000px] animate-spin-slow select-none pointer-events-none"
      />

    
 <div className="mt-8">
        <h1 className="text-3xl sm:text-5xl fond-bold text-black tracking-tight">
          AirPods Pro 3
        </h1>
        <p className="text-gray-600 text-base sm:text-lg mt-4  fond-bold text-black max-w-xl mx-auto leading-relaxed">
          The world’s best in-ear Active Noise Cancellation. <br />
          <span className="block mt-2 font-bold  text-black">₹25900.00*</span>
        </p>

     
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gray-200 text-black px-6 py-3 rounded-full font-medium hover:bg-gray-300 transition">
            Learn more
          </button>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
</div>
    </div>
  );
}
