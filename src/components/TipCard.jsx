import React from "react";

const TipCard = ({ tipAmount, totalAmount }) => {
  return (
    <div className="space-y-8">
      {/* Tip Amount */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-white font-semibold text-lg">Tip Amount</h1>
          <p className="text-cyan-300 text-sm">/ person</p>
        </div>
        <div className="text-4xl font-bold text-cyan-400">
          ${tipAmount.toFixed(2)}
        </div>
      </div>

      {/* Total Amount */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-white font-semibold text-lg">Total</h1>
          <p className="text-cyan-300 text-sm">/ person</p>
        </div>
        <div className="text-4xl font-bold text-cyan-400">
          ${totalAmount.toFixed(2)}
        </div>
      </div>
    </div>
  );
};

export default TipCard;
