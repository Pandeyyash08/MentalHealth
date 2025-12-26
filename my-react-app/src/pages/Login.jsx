import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
  const [step, setStep] = useState(1); // 1: Email, 2: OTP
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/auth/request-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (response.ok) {
      setStep(2);
      alert("Check your email for the OTP");
    } else {
      alert("Email not found. Please register first.");
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, otp }),
    });
    const result = await response.json();

    if (response.ok) {
      const userData = { id: result.user.id, name: result.user.name };
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      navigate("/");
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-teal-50 p-6">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl w-full max-w-md space-y-6">
        <h2 className="text-3xl font-black text-teal-900 text-center">
          {step === 1 ? "Login with OTP" : "Enter Code"}
        </h2>

        {step === 1 ? (
          <form onSubmit={handleSendOTP} className="space-y-4">
            <input
              required
              type="email"
              placeholder="Enter your registered email"
              className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-teal-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="w-full bg-teal-800 text-white p-4 rounded-2xl font-bold hover:bg-teal-900">
              Get OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <p className="text-center text-gray-500 text-sm italic">
              Sent to {email}
            </p>
            <input
              required
              type="text"
              placeholder="6-digit OTP"
              className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-teal-500 text-center text-2xl tracking-widest"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button className="w-full bg-teal-800 text-white p-4 rounded-2xl font-bold hover:bg-teal-900">
              Verify & Login
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-teal-700 text-sm"
            >
              Change Email
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
