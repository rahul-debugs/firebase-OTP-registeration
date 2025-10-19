import React, { useState } from "react";
import { auth, db, RecaptchaVerifier, signInWithPhoneNumber } from "./firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function LoginWithOTP() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const setUpRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );
    }
  };

  const requestOTP = async () => {
    if (!phone) return alert("Enter phone number (e.g. +91xxxxxxxxxx)");
    setUpRecaptcha();
    try {
      const confirmation = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier);
      setConfirmationResult(confirmation);
      setMessage("OTP sent successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const verifyOTP = async () => {
    if (!otp) return alert("Enter OTP");
    try {
      const result = await confirmationResult.confirm(otp);
      const user = result.user;

      await setDoc(doc(db, "users", user.uid), {
        phoneNumber: user.phoneNumber,
        uid: user.uid,
        createdAt: serverTimestamp(),
      });

      setMessage("Phone verified successfully ✅ Redirecting...");
      setTimeout(() => navigate("/home"), 1500);
    } catch (error) {
      setMessage("Invalid OTP. Try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h2 className="text-xl font-semibold mb-4">Login with OTP</h2>
      <input
        type="tel"
        placeholder="+1 1234567890"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="border p-2 rounded mb-2 w-64"
      />
      <button
        onClick={requestOTP}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Send OTP
      </button>

      {confirmationResult && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="border p-2 rounded mt-4 w-64"
          />
          <button
            onClick={verifyOTP}
            className="bg-green-500 text-white px-4 py-2 rounded mt-2"
          >
            Verify OTP
          </button>
        </>
      )}

      <div id="recaptcha-container"></div>
      <p className="mt-4 text-sm text-gray-600">{message}</p>
    </div>
  );
}
