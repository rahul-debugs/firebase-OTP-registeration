import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./Register";
import LoginWithOTP from "./LoginWithOTP";
import Home from "./Home";

export default function App() {
  return (
    <Router>
      <div className="p-4 flex gap-4 justify-center bg-gray-100">
        <Link to="/" className="text-blue-600">OTP Login</Link>
        <Link to="/register" className="text-green-600">Register</Link>
      </div>

      <Routes>
        <Route path="/" element={<LoginWithOTP />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </Router>
  );
}
