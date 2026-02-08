import { useState } from "react";

import Header from "./components/Header";
import Results from "./components/Results";
import UserInput from "./components/UserInput";

const INITIAL_USER_INPUT = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
};

function App() {
  const [userInput, setUserInput] = useState(INITIAL_USER_INPUT);

  const isInputValid =
    userInput.initialInvestment > 0 &&
    userInput.annualInvestment > 0 &&
    userInput.expectedReturn > 0 &&
    userInput.duration >= 1;

  function handleChange(event) {
    setUserInput((prevUserInput) => {
      return { ...prevUserInput, [event.target.id]: +event.target.value };
    });
  }

  return (
    <>
      <Header />
      <UserInput onChange={handleChange} userInput={userInput} />
      {!isInputValid && (
        <p className="center">
          Please enter values that are greater than zero.
        </p>
      )}
      {isInputValid && <Results input={userInput} />}
    </>
  );
}

export default App;
