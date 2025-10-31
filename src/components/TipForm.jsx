import React from "react";

const TipForm = ({ label, icon, value, onHandleInput, placeholder = "0" }) => {
  return (
    <div>
      <label className="block text-gray-600 text-sm font-medium mb-2">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </span>
        <input
          type="number"
          value={value || ""}
          onChange={(e) => onHandleInput(e.target.value)}
          placeholder={placeholder}
          min="0"
          className="w-full bg-gray-50 text-right text-2xl font-bold text-cyan-900 py-3 px-4 pr-3 rounded-lg border-2 border-transparent focus:border-cyan-400 focus:outline-none"
        />
      </div>
    </div>
  );
};

export default TipForm;
