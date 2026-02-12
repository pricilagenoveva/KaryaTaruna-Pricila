"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

 const handleRegister = async (e) => {
    e.preventDefault();
    if (!agreeTerms) {
      alert("You must agree to the Terms of Use and Privacy Policy");
      return;
    }
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      // Jangan simpan token, user harus login dulu
      alert("Registration successful! Please login to continue.");

      // Redirect ke halaman login
      router.push("/login");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F8] flex flex-col md:flex-row items-center justify-center px-4 md:px-16 py-12 gap-12">
      {/* Left Side - Testimonials */}
      <div className="flex-1 max-w-lg order-1 md:order-1">
        <h2 className="text-gray-800 text-3xl font-medium leading-snug mb-4">
          Students Testimonials
        </h2>
        <p className="text-gray-600 text-base leading-relaxed mb-6">
          Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam eget elit id imperdiet et.
          Cras eu sit dignissim lorem nibh et. Ac cum eget habitasse in velit fringilla feugiat
          senectus in.
        </p>

        {/* Testimonial Card */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
          <div className="p-6">
            <p className="text-gray-700 text-base leading-relaxed">
              The web design course provided a solid foundation for me. The instructors were
              knowledgeable and supportive, and the interactive learning environment was engaging.
              I highly recommend it!
            </p>
          </div>

          <div className="border-t border-gray-200"></div>

          <div className="bg-gray-50 flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <img
                src="https://firebasestorage.googleapis.com/v0/b/codeless-app.appspot.com/o/projects%2F0SKIe73JNBMNnSLlT8Jc%2F060d532c38205534120462d09c4e8e3cba3e1c06Image.png?alt=media&token=accff57f-d8bc-458d-9bf9-aff0ffa7b396"
                alt="Sarah L"
                className="w-12 h-12 rounded-md object-cover"
              />
              <span className="text-gray-800 font-semibold">Sarah L</span>
            </div>
            <button className="px-4 py-2 bg-gray-100 border border-gray-200 rounded-md text-gray-800 font-medium hover:bg-gray-200">
              Read Full Story
            </button>
          </div>
        </div>
      </div>

      {/* Right Side - Register Card */}
      <div className="flex-1 max-w-md order-2 md:order-2 bg-white rounded-xl shadow-sm p-8">
        <h1 className="text-3xl font-semibold text-center mb-2 text-black">Sign Up</h1>
        <p className="text-gray-500 text-center mb-6">
          Create an account to unlock exclusive features.
        </p>

        <form onSubmit={handleRegister} className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-sm font-medium mb-1 text-black">Full Name</label>
            <input
              type="text"
              placeholder="Enter your Name"
            className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-gray-50 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
              value={name}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1 text-black">Email</label>
            <input
              type="email"
              placeholder="Enter your Email"
             className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-gray-50 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-medium mb-1 text-black">Password</label>
            <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your Password"
                className="w-full h-12 px-4 rounded-lg border border-gray-200 bg-gray-50 placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            
            {/* Button di dalam input */}
            <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 top-5 flex items-center text-gray-500"
            >
                <img
                src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2F3122d79c-0e56-4249-972a-8fa4f2428db8.png"
                alt="Toggle Password"
                className="w-6 h-6 object-contain"
                />
            </button>
            </div>


          {/* Terms */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={() => setAgreeTerms(!agreeTerms)}
            />
            <span>
              I agree with{" "}
              <span className="underline cursor-pointer">Terms of Use</span> and{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>
            </span>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className="w-full h-12 bg-[#34C759] text-white rounded-lg font-medium hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="px-4 text-sm text-gray-400">OR</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Google Sign Up */}
        <button className="flex items-center justify-center text-black w-full h-12 bg-gray-100 border border-gray-200 rounded-lg font-medium hover:bg-gray-200 transition">
          <img
            src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fa4f33769-7c68-40b9-bc92-57846811fd86.png"
            alt="Google Logo"
            className="w-6 h-6 mr-2"
          />
          Sign Up with Google
        </button>

        {/* Already have account */}
        <p className="text-center text-sm mt-6 text-black">
          Already have an account?{" "}
          <span
            className="underline font-medium cursor-pointer"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
