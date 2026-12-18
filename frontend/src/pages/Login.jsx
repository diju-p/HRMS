import axios from 'axios'
import  React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from "../context/authContext"

const Login = () => {
   const [email, setEmail] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState(null)
   const {login} = useAuth()
   const navigate = useNavigate()
  

   const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login", 
        {  email, password }
      );

    if(response.data.success) {
    login(response.data.user)
    localStorage.setItem("token", response.data.token)
    if(response.data.user.role === "admin") {
      navigate('/admin-dashboard')
    }else {
      navigate("/employee-dashboard")
    }
  }
    } catch (error) {
    if(error.response && !error.response.data.success) {
      setError(error.response.data.error)
    }else{
      setError("Something went wrong")
    }
    }
  };

 return (
    <div className="min-h-screen flex items-center justify-center animated-bg">
      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-10 w-full max-w-md transform transition-all hover:scale-105">
        {/* Title */}
        <h2 className="font-silkscreen text-2xl text-center text-gray-800 mb-6">
          Human Resource Management System
        </h2>

        {/* Login Form */}
          <h2 className="text-xl font-semibold text-center text-gray-700">
            Login
          </h2>
          {error && <p className="text-red-500">{error}</p>}
          

 {/* Email */}
  <form className="space-y-5" onSubmit={handleSubmit}>
<div>
  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
    Email
  </label>
  <input
    id="email"
    name="email"
    type="email"
    placeholder="Enter Email"
    autoComplete="email"
    className="w-full px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    onChange={(e) => setEmail(e.target.value)}
    required
  />
</div>


{/* Password */}
<div>
  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
    Password
  </label>
  <input
    id="password"
    type="password"
    name="password"
    placeholder="********"
    className="w-full px-4 py-2 border rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
    onChange={(e) => setPassword(e.target.value)}
    required
  />
</div>


         {/* Remember Me + Forgot Password */}
<div className="flex items-center justify-between text-sm">
  <label htmlFor="remember" className="flex items-center">
    <input
      id="remember"
      name="remember"
      type="checkbox"
      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
    />
    <span className="ml-2 text-gray-600">Remember Me</span>
  </label>
  <a href="#" className="text-blue-600 hover:underline">
    Forgot Password?
  </a>
</div>


          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-bold rounded-xl shadow-md hover:opacity-90 transition"
          >
            Login
          </button>
        </form>
      </div>

      {/* Animated Gradient Background */}
      <style>
        {`
          .animated-bg {
            background: linear-gradient(-45deg, #1e3a8a, #9333ea, #db2777, #2563eb);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
          }
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </div>
  );
}

export default Login