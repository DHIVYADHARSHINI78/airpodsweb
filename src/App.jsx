import React from "react";
import Navbar from "./Navbar";
import Girl from "./Girl";

import AirpodsHero from "./AirpodsHero";


function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
        <AirpodsHero />
        <Girl/>
    </div>
  );
}

export default App;
