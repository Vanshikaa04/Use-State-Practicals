import { useState } from "react";

export default function LivePreview() {
  const [text, setText] = useState("");

  return (
    <div className="text-center">
      <h3>Live Preview</h3>
      <input className="form-control w-50 mx-auto"
        onChange={(e) => setText(e.target.value)} />
      <p className="mt-2">{text}</p>
    </div>
  );
}
