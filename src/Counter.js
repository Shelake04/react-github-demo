import { useState } from "react";

function Counter() {
  // Step 1: Create a state variable 'count' and a function 'setCount'
  const [count, setCount] = useState(0);

  // Step 2: Function to handle button click
  function increaseCount() {
    setCount(count + 1);
  }

  // Step 3: Return JSX
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>React Counter Example</h2>
      <p>Current Count: {count}</p>
      <button onClick={increaseCount}>Click Me!</button>
    </div>
  );
}

export default Counter;
