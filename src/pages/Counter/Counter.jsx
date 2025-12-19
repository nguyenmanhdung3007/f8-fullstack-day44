import { Button } from "@/components/ui/button";
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const clickHandler = () => {
    setCount(count + 1);
  };

  return (
    <div className="flex justify-center items-center gap-5">
      <span>Count is {count}</span>
      <Button onClick={clickHandler}>Increase</Button>
    </div>
  );
}

export default Counter;
