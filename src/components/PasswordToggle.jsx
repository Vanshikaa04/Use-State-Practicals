import { useState } from "react";

export default function PasswordToggle() {
  const [show, setShow] = useState(false);

  return (
    <div className="text-center">
      <h3>Password Toggle</h3>
      <input type={show ? "text" : "password"} className="form-control w-50 mx-auto" />
      <button className="btn btn-warning mt-2" onClick={() => setShow(!show)}>
        Show / Hide
      </button>
    </div>
  );
}
