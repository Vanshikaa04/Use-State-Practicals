import { useState } from "react";

export default function TextColor() {
  const [color, setColor] = useState("black");

  return (
    <div className="text-center">
      <h3 style={{ color }}>Change My Color</h3>
      <button className="btn btn-danger me-2" onClick={() => setColor("red")}>Red</button>
      <button className="btn btn-success" onClick={() => setColor("green")}>Green</button>
    </div>
  );
}
