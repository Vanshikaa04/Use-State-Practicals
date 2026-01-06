import { useState } from "react";

export default function Marksheet() {
  const [marks, setMarks] = useState(0);

  return (
    <div className="text-center">
      <h3>Marksheet</h3>
      <input type="number" className="form-control w-50 mx-auto"
        onChange={(e) => setMarks(e.target.value)} />
      <p className="mt-2">
        Result: {marks >= 40 ? "Pass ✅" : "Fail ❌"}
      </p>
    </div>
  );
}
