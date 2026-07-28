"use client";

import { useState } from "react";

export default function Page() {
  const [count, setCount] = useState(0);
  const [clickCount, setClickCount] = useState(0);
  const [step, setStep] = useState(1);
  const [showButtons, setShowButtons] = useState(true);

  const handlePlusOne = () => {
    setCount(count + step);
    setClickCount((prev) => prev + 1);
  };
  const reset = () => {
    setCount(0);
    setClickCount(0);
  };
  const handleDecrement = () => {
    setCount((prevCount) => {
      if (prevCount <= 0) {
        return 0;
      }
      return prevCount - step;
    });
    setClickCount((prev) => prev + 1);
  };
  const isTenPlus = () => {
    setStep((prevStep) => (prevStep === 1 ? 10 : 1));
  };
  return (
  <div>
    {showButtons ? (      <>
        <h1>
          {count} - {clickCount} clicks
        </h1>
        <button onClick={handlePlusOne}>+{step}</button>
        <button onClick={handleDecrement}>-{step}</button>
        <button onClick={reset}>reset</button>
        <button onClick={isTenPlus}>step</button>
        <button onClick={() => setShowButtons(false)}>Hide All Controls</button>
      </>
    ) : (
      <button onClick={() => setShowButtons(true)}>Show Controls</button>
    )}
  </div>
);
}
