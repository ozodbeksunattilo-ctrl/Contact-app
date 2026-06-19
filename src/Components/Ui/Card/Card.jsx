import React, { useState } from "react";

function Card() {
  const [number, setNumber] = useState(0);

  const numbers = () => {
    setNumber(number + 1);
  };

  const son = () => {
    setNumber(number - 1);
  };

  const clear = () => {
    setNumber(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-[450px] p-10 rounded-3xl shadow-2xl bg-base-200 text-center">
        <h2 className="text-3xl font-bold mb-8">Counter App</h2>

      <h1 className="text-7xl font-bold mb-10 transition-all duration-300">
  {number}
</h1>

        <div className="flex justify-center gap-4">
          <button
            className="btn btn-primary text-2xl px-8"
            onClick={numbers}
          >
            +
          </button>

          <button
            className="btn btn-secondary text-2xl px-8"
            onClick={son}
          >
            -
          </button>

          <button
            className="btn btn-error text-white"
            onClick={clear}
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default Card;