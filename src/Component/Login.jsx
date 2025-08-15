// import React from "react";
// import { Link } from "react-router-dom";

// function Login() {
//   return (
//     <div className="min-h-screen bg-[#f7f6f3] flex items-center justify-center px-4 py-12">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
//         <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
//         <p className="text-sm text-gray-500 mb-6">
//           Don't have an account?{" "}
//           <Link to="/signup.html" className="text-red-600 hover:underline">
//             Sign up
//           </Link>
//         </p>

//         <form className="space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Email address
//             </label>
//             <input
//               type="email"
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500"
//               placeholder="you@example.com"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500"
//               placeholder="********"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-900 transition"
//           >
//             Log In
//           </button>
//         </form>

//         <p className="mt-6 text-xs text-gray-400 text-center">
//           By logging in, you agree to our{" "}
//           <span className="text-gray-700 underline cursor-pointer">
//             Terms & Conditions
//           </span>{" "}
//           and{" "}
//           <span className="text-gray-700 underline cursor-pointer">
//             Privacy Policy
//           </span>
//           .
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/user/login", formData);
      alert("Login successful!");
      navigate("/"); // Redirect to home or dashboard
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Login failed. Check credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6f3] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
        <p className="text-sm text-gray-500 mb-6">
          Don't have an account?{" "}
          <Link to="/signup" className="text-red-600 hover:underline">
            Sign up
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="********"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-900 transition"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;

