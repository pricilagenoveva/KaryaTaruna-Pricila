"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useContext } from "react";
import { AuthContext } from "../layout/authContext";

export default function Navbar() {
  const { token, setToken } = useContext(AuthContext);
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // cek token di localStorage
  const checkLogin = () => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    checkLogin();

    // listener untuk update state jika token berubah di tab lain
    const handleStorage = () => checkLogin();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    localStorage.removeItem("token");
    alert("You have successfully logged out!");
    setIsLoggedIn(false); // <- update state langsung
    router.push("/login");
  };

  return (
    <nav className="w-full h-20 bg-white shadow flex justify-between items-center px-16">
      {/* Logo */}
      <div className="flex items-center space-x-4">
        <div className="w-11 h-11 bg-green-500 rounded-md flex items-center justify-center">
          <img
            src="https://storage.googleapis.com/codeless-app.appspot.com/uploads%2Fimages%2F0SKIe73JNBMNnSLlT8Jc%2Fddaafb14-14ee-446b-b6ec-b041664be902.png"
            alt="Logo"
            className="w-9 h-6 object-contain"
          />
        </div>

        {/* Menu hanya tampil kalau sudah login */}
        {isLoggedIn && (
          <>
            <Link href="/home" className="text-gray-800 hover:text-green-600 font-medium">
              Home
            </Link>
            <Link href="/tutorial" className="text-gray-800 hover:text-green-600 font-medium">
              Courses
            </Link>
            <Link href="/about" className="text-gray-800 hover:text-gray-400 font-medium pointer-events-none">
              About Us
            </Link>
            <Link href="/pricing" className="text-gray-800 hover:text-gray-400 font-medium pointer-events-none">
              Pricing
            </Link>
            <Link href="/contact" className="text-gray-800 hover:text-gray-400 font-medium pointer-events-none">
              Contact
            </Link>
          </>
        )}
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center space-x-4">
        {!isLoggedIn ? (
          <>
            <Link
              href="/register"
              className={`px-5 py-2 rounded-md font-medium ${
                pathname === "/register"
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "text-gray-800 hover:text-green-600 bg-transparent"
              }`}
            >
              Sign Up
            </Link>

            <Link
              href="/login"
              className={`px-5 py-2 rounded-md font-medium ${
                pathname === "/login"
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "text-gray-800 hover:text-green-600 bg-transparent"
              }`}
            >
              Login
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="px-5 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 font-medium"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
