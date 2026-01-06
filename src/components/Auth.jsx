import { useState } from "react";

export default function Auth() {
  const [login, setLogin] = useState(false);

  return (
    <div className="text-center">
      <h3>Authentication</h3>
      <button className="btn btn-primary" onClick={() => setLogin(!login)}>
        {login ? "Logout" : "Login"}
      </button>
      <p className="mt-2">
        Status: {login ? "Logged In" : "Logged Out"}
      </p>
    </div>
  );
}
