import { useState } from "react";

export default function OTP() {
  const [otp, setOtp] = useState("");
  const [msg, setMsg] = useState("");

  const verify = () => {
    setMsg(otp === "1234" ? "Verified ✅" : "Invalid ❌");
  };

  return (
    <div className="text-center">
      <h3>OTP Verification</h3>
      <input className="form-control w-50 mx-auto"
        onChange={(e) => setOtp(e.target.value)} />
      <button className="btn btn-success mt-2" onClick={verify}>Verify</button>
      <p className="mt-2">{msg}</p>
    </div>
  );
}
