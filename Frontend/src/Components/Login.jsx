import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({ email:"", password:"" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
  const res = await axios.post("http://localhost:5000/api/auth/login", formData, { withCredentials: true });
  console.log(`Welcome ${res.data.user.firstName}`);
  window.location.href = "/";   
} catch (err) {
  console.error(err.response?.data?.message || "Error logging in");
}

};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-sm bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Log In</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input type="email" name="email" onChange={handleChange} placeholder="Email" className="w-full border rounded-md px-3 py-2"/>
          <input type="password" name="password" onChange={handleChange} placeholder="Password" className="w-full border rounded-md px-3 py-2"/>
          <button type="submit" className="w-full bg-purple-600 text-white py-2 rounded-md">Log in</button>
        </form>
      </div>
    </div>
  );
}
export default Login;
