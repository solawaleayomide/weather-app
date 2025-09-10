import React, { useState } from "react";
import { Check, ChevronDown, Settings } from "lucide-react";
import UnitCard from "./unitCard";
import { useWeather } from "../context/weatherContext";

function UnitsDropdown() {
  const [open, setOpen] = useState(false);

  const { temp, setTemp, wind, setWind, precp, setPrecp } = useWeather();

  const unitData = [
    {
      label: "Temperature",
      value: temp,
      onChange: setTemp,
      options: [
        { value: "Celsius", label: "Celsius (°C)" },
        { value: "Fahrenheit", label: "Fahrenheit (°F)" },
      ],
    },
    {
      label: "Wind Speed",
      value: wind,
      onChange: setWind,
      options: [
        { value: "km/h", label: "Kilometers (km/h)" },
        { value: "mph", label: "Miles (mph)" },
      ],
    },
    {
      label: "Precipitation",
      value: precp,
      onChange: setPrecp,
      options: [
        { value: "Millimeters", label: "Millimeters (mm)" },
        { value: "Inches", label: "Inches (in)" },
      ],
    },
  ];

  return (
    <div className="font-sans relative">
      <button
        className="flex items-center gap-1 py-1 px-2 rounded-lg shadow-2xl text-neutral-100 bg-neutral-800"
        onClick={() => setOpen(!open)}
      >
        <Settings className="w-4 h-4" />
        Units
        <ChevronDown className="w-4 h-4" />
      </button>

      {open && (
        <div className="absolute top-10 w-64 right-1  rounded-lg bg-neutral-800 text-neutral-100 shadow-2xl p-3 z-50">
          {/* Header */}
          <div className="px-3 py-2 text-sm border-b border-neutral-700">
            Switch to Imperial
          </div>

          {unitData.map((section, index) => (
            <UnitCard
              key={index}
              label={section.label}
              options={section.options}
              value={section.value}
              onChange={section.onChange}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UnitsDropdown;
