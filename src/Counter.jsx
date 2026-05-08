import { useState } from "react";
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <h1> Count Value: {count} </h1>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
}
export default Counter;
