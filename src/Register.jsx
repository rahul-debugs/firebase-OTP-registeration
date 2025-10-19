import React, { useState } from "react";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { app } from "./firebase";

export default function Register() {
  const navigate = useNavigate();
  const auth = getAuth(app);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const registerUser = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setMessage("Registered successfully ✅ Redirecting...");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h2 className="text-xl font-semibold mb-4">Register</h2>
      <input
        type="email"
        placeholder="Email"
        className="border p-2 rounded mb-2 w-64"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="border p-2 rounded mb-2 w-64"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={registerUser}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Register
      </button>
      <p className="mt-4 text-sm text-gray-600">{message}</p>
    </div>
  );
}
