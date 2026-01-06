import { useState } from "react";

export default function Calculator() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const [res, setRes] = useState(0);

  return (
    <div className="text-center">
      <h3>Calculator</h3>
      <input type="number" onChange={(e) => setA(+e.target.value)} />
      <input type="number" className="ms-2" onChange={(e) => setB(+e.target.value)} />
      <br /><br />
      <button className="btn btn-success" onClick={() => setRes(a + b)}>Add</button>
      <h4 className="mt-2">Result: {res}</h4>
    </div>
  );
}
