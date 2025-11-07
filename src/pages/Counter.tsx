import { useState } from "react";
import { Button } from "../components/Button";
import { ShowCounter } from "../components/ShowCounter";

export const Counter = () => {
  const [counter, setCounter] = useState(0);

  const decreaseCounter = () => {
    if (counter < 1) return;
    setCounter(counter - 1);
  };

  const increaseCounter = () => {
    if (counter >= 20) return;
    setCounter(counter + 1);
  };

  const resetCounter = () => {
    setCounter(0)
  };

  return (
    <div className="my-10">
      <ShowCounter counter={counter} />
      <div className="flex my-4 gap-3">
        <Button text="Disminuir" handleClick={decreaseCounter} />
        <Button text="Resetear" handleClick={resetCounter} />
        <Button text="Aumentar" handleClick={increaseCounter} />
      </div>
    </div>
  );
};
