import { useState } from "react";
import Counter from "./Counter";
import { Button } from "@/components/ui/button";

function CounterPage() {
  const [random, setRandom] = useState();

  const clickHandler = () => {
    setRandom(Math.random());
  };

  return (
    <div className="flex flex-col gap-3 mt-5 mb-5 rounded-xl border p-10">
      <Counter key={random} />
      <Button onClick={clickHandler}>Reset Counter</Button>
    </div>
  );
}

export default CounterPage;
