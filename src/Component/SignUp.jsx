// import React from "react";
// import { Link } from "react-router-dom";

// function Signup() {
//   return (
//     <>
    

//     <div className="min-h-screen bg-[#f7f6f3] flex items-center justify-center px-4 py-12">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
//         <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
//         <p className="text-sm text-gray-500 mb-6">
//           Join the style revolution. Already have an account?{" "}
//           <Link to="/login.html" className="text-red-600 hover:underline">
//             Log in
//           </Link>
//         </p>

//         <form className="space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Full Name
//             </label>
//             <input
//               type="text"
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-red-500 focus:border-red-500"
//               placeholder="John Doe"
//               required
//             />
//           </div>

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
//             Sign Up
//           </button>
//         </form>

//         <p className="mt-6 text-xs text-gray-400 text-center">
//           By signing up, you agree to our{" "}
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
//     </>
//   );

// }

// export default Signup;

// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// function Signup() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: ""
//   });

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:8080/user/signup", formData);
//       alert("Signup successful!");
//       navigate("/login"); // Redirect to login page
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       alert("Signup failed. Try again.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#f7f6f3] flex items-center justify-center px-4 py-12">
//       <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
//         <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
//         <p className="text-sm text-gray-500 mb-6">
//           Already have an account?{" "}
//           <Link to="/login" className="text-red-600 hover:underline">
//             Log in
//           </Link>
//         </p>

//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">Full Name</label>
//             <input
//               type="text"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg"
//               placeholder="John Doe"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Email address</label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg"
//               placeholder="you@example.com"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">Password</label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg"
//               placeholder="********"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-900 transition"
//           >
//             Sign Up
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Signup;


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/user/signup", formData);
      alert("Signup successful!");
      navigate("/"); // ✅ Redirect to home page after signup
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Signup failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f7f6f3] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
        <p className="text-sm text-gray-500 mb-6">
          Already have an account?{" "}
          <Link to="/login" className="text-red-600 hover:underline">
            Log in
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg"
              placeholder="John Doe"
              required
            />
          </div>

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
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-xs text-gray-400 text-center">
          By signing up, you agree to our{" "}
          <span className="text-gray-700 underline cursor-pointer">
            Terms & Conditions
          </span>{" "}
          and{" "}
          <span className="text-gray-700 underline cursor-pointer">
            Privacy Policy
          </span>.
        </p>
      </div>
    </div>
  );
}

export default Signup;
