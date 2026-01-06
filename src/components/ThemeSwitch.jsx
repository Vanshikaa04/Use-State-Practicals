import { useState } from "react";

export default function ThemeSwitch() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`p-4 text-center ${dark ? "bg-dark text-white" : "bg-light"}`}>
      <h3>Light / Dark Mode</h3>
      <button className="btn btn-secondary" onClick={() => setDark(!dark)}>
        Toggle Theme
      </button>
    </div>
  );
}
