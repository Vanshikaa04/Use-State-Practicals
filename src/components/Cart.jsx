import { useState } from "react";

export default function Cart() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <h3>Shopping Cart</h3>
      <h4>Items: {count}</h4>
      <button className="btn btn-success me-2" onClick={() => setCount(count + 1)}>Add</button>
      <button className="btn btn-danger" onClick={() => setCount(count - 1)}>Remove</button>
    </div>
  );
}
