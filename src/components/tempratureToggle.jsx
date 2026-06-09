import React from "react";


function TempratureToggle({unit, onToggle}) {
  console.log(unit);
  
  return (
    <div className="w-full max-w-25 bg-white/30 rounded-lg p-0.5  font-semibold transition" >
      <button 
      onClick={onToggle}
      className={`${unit === "C" ? "text-blue-600 bg-white" : "text-white hover:bg-white/20"} rounded-lg   px-4 py-2 transition-all duration-200 `}>
        °C
      </button>
      <button
      onClick={onToggle}
      className={`${unit === "F" ? "text-blue-600 bg-white" : "text-white hover:bg-white/20"} rounded-lg   px-4 py-2 transition-all duration-200 `}>
        °F
      </button>
    </div>
  );
}

export default TempratureToggle;
