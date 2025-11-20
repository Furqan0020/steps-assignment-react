import React, { useState } from "react";
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
function App() {
  const [steps, setSteps] = useState(1);
  const [isOpen, setIsOpen] = useState(true);
  function handleNext() {
    return steps < 3 && setSteps((steps) => steps + 1);
  }
  function handlePrevious() {
    return steps > 1 && setSteps((steps) => steps - 1);
  }
  console.log(isOpen);
  return (
    <>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>
        &times;
      </button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={steps == 1 ? "active" : ""}>1</div>
            <div className={steps == 2 ? "active" : ""}>2</div>
            <div className={steps == 3 ? "active" : ""}>3</div>
          </div>
          <div className="message">
            Step {steps}: {messages[steps - 1]}{" "}
          </div>
          <div className="buttons">
            <Buttons
              bgColor="#7950f2"
              color="#fff"
              text="Previous"
              btnHandler={handlePrevious}
            />
            <Buttons
              bgColor="#7950f2"
              color="#fff"
              text="Next"
              btnHandler={handleNext}
            />
          </div>
        </div>
      )}
    </>
  );
}
function Buttons({ bgColor, color, btnHandler, text }) {
  return (
    <button
      style={{ backgroundColor: bgColor, color: color }}
      onClick={btnHandler}
    >
      {text}
    </button>
  );
}
export default App;
