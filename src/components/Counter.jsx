import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <h3>Counter App</h3>
      <h1>{count}</h1>
      <button className="btn btn-success me-2" onClick={() => setCount(count + 1)}>+</button>
      <button className="btn btn-danger" onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}
