import { useState } from "react";

export default function Toggle() {
  const [show, setShow] = useState(true);

  return (
    <div className="text-center">
      <h3>Toggle Text</h3>
      <button className="btn btn-primary" onClick={() => setShow(!show)}>
        Toggle
      </button>
      {show && <p className="mt-3">Hello React 👋</p>}
    </div>
  );
}
