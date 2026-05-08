import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "STUDENT",
  });
  const [error, setError] = useState("");   // ✅ error state
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear old error

    try {
      await axios.post("http://localhost:5000/api/auth/register", formData, {
        withCredentials: true,
      });
      // ✅ redirect after success
      navigate("/login");
    } catch (err) {
      // ✅ show error inline instead of console only
      setError(err.response?.data?.message || "Error signing up");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Sign Up</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input name="firstName" onChange={handleChange} placeholder="First Name" className="w-full border rounded-md px-3 py-2"/>
          <input name="lastName" onChange={handleChange} placeholder="Last Name" className="w-full border rounded-md px-3 py-2"/>
          <input type="email" name="email" onChange={handleChange} placeholder="Email" className="w-full border rounded-md px-3 py-2"/>
          <input type="password" name="password" onChange={handleChange} placeholder="Password" className="w-full border rounded-md px-3 py-2"/>
          <select name="role" onChange={handleChange} className="w-full border rounded-md px-3 py-2">
            <option value="STUDENT">Student</option>
            <option value="MENTOR">Mentor</option>
          </select>
          <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-md">Sign Up</button>
        </form>

        {/* ✅ error message displayed here */}
        {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
      </div>
    </div>
  );
}

export default Signup;
