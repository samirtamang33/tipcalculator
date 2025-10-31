import React from "react";

const TipButton = ({
  tipPercentage,
  isSelected = false,
  onClick,
  isCustom = false,
  customValue = "",
  onCustomChange,
}) => {
  if (isCustom) {
    return (
      <div className="relative">
        <input
          type="text"
          placeholder="Custom"
          value={customValue}
          onChange={(e) => onCustomChange?.(e.target.value)}
          className="w-full h-full bg-gray-100 text-gray-700 text-center rounded-lg font-semibold border-2 border-transparent focus:border-cyan-400 focus:outline-none py-3 px-4"
        />
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
        isSelected
          ? "bg-cyan-400 text-cyan-900"
          : "bg-cyan-900 text-white hover:bg-cyan-700"
      }`}
    >
      {tipPercentage}%
    </button>
  );
};

export default TipButton;
