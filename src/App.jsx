import React, { useState, useEffect, useCallback } from "react";
import TipForm from "./components/TipForm";
import TipButton from "./components/TipButton";
import TipCard from "./components/TipCard";

const App = () => {
  const [bill, setBill] = useState(0);
  const [tip, setTip] = useState(0);
  const [customTip, setCustomTip] = useState("");
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [tipAmount, setTipAmount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  const calculateTipAmount = useCallback(() => {
    if (bill > 0 && tip > 0 && numberOfPeople > 0) {
      const calculatedTipAmount = (bill * (tip / 100)) / numberOfPeople;
      const calculatedTotalAmount =
        (bill + bill * (tip / 100)) / numberOfPeople;

      setTipAmount(calculatedTipAmount);
      setTotalAmount(calculatedTotalAmount);
    } else {
      setTipAmount(0);
      setTotalAmount(0);
    }
  }, [bill, tip, numberOfPeople]);

  // Calculate tip whenever inputs change
  useEffect(() => {
    calculateTipAmount();
  }, [calculateTipAmount]);

  const handleTipSelect = (tipPercent) => {
    setTip(tipPercent);
    setCustomTip(""); // Clear custom tip when preset is selected
  };

  const handleCustomTip = (value) => {
    setCustomTip(value);
    const customTipValue = parseFloat(value);
    if (!isNaN(customTipValue)) {
      setTip(customTipValue);
    }
  };

  const handleReset = () => {
    setBill(0);
    setTip(0);
    setCustomTip("");
    setNumberOfPeople(1);
    setTipAmount(0);
    setTotalAmount(0);
  };

  const isResetDisabled = bill === 0 && tip === 0 && numberOfPeople === 1;

  return (
    <div className="min-h-screen bg-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto w-full">
        <h1 className="text-3xl font-bold text-cyan-900 text-center mb-8 tracking-widest">
          S P L I T T E R
        </h1>

        <div className="bg-white rounded-3xl shadow-xl p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Inputs */}
          <div className="space-y-8">
            {/* Bill Input */}
            <TipForm
              label="Bill"
              icon="$"
              value={bill}
              onHandleInput={(value) => setBill(parseFloat(value) || 0)}
              placeholder="0"
            />

            {/* Tip Selection */}
            <div>
              <label className="block text-gray-600 text-sm font-medium mb-4">
                Select Tip %
              </label>
              <div className="grid grid-cols-3 gap-3">
                <TipButton
                  tipPercentage={5}
                  isSelected={tip === 5}
                  onClick={() => handleTipSelect(5)}
                />
                <TipButton
                  tipPercentage={10}
                  isSelected={tip === 10}
                  onClick={() => handleTipSelect(10)}
                />
                <TipButton
                  tipPercentage={15}
                  isSelected={tip === 15}
                  onClick={() => handleTipSelect(15)}
                />
                <TipButton
                  tipPercentage={25}
                  isSelected={tip === 25}
                  onClick={() => handleTipSelect(25)}
                />
                <TipButton
                  tipPercentage={50}
                  isSelected={tip === 50}
                  onClick={() => handleTipSelect(50)}
                />
                <TipButton
                  tipPercentage="Custom"
                  isCustom={true}
                  customValue={customTip}
                  onCustomChange={handleCustomTip}
                />
              </div>
            </div>

            {/* Number of People Input */}
            <TipForm
              label="Number of People"
              icon="👤"
              value={numberOfPeople}
              onHandleInput={(value) => setNumberOfPeople(parseInt(value) || 1)}
              placeholder="0"
            />
          </div>

          {/* Right Column - Results */}
          <div className="bg-cyan-900 rounded-2xl p-8 flex flex-col">
            <TipCard tipAmount={tipAmount} totalAmount={totalAmount} />

            <button
              onClick={handleReset}
              disabled={isResetDisabled}
              className={`w-full mt-auto py-4 rounded-lg font-semibold text-cyan-900 transition-all duration-200 ${
                isResetDisabled
                  ? "bg-cyan-800 text-cyan-900 cursor-not-allowed opacity-50"
                  : "bg-cyan-400 hover:bg-cyan-300 active:scale-95"
              }`}
            >
              RESET
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
