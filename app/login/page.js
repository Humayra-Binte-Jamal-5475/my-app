"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await signIn("credentials", {
      username,
      password,
      callbackUrl: "/", // Redirect after login
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen 
                    bg-gradient-to-br from-pink-100 to-indigo-100 
                    dark:from-gray-900 dark:to-gray-800">
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-extrabold text-center mb-6 
                       bg-gradient-to-r from-pink-500 to-purple-600 
                       bg-clip-text text-transparent">
          Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 border rounded-lg text-black
                       bg-gray-50 dark:bg-gray-800 
                       focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border rounded-lg text-black
                       bg-gray-50 dark:bg-gray-800 
                       focus:ring-2 focus:ring-pink-500"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r 
                       from-pink-500 to-purple-600 text-white font-bold
                       hover:from-pink-600 hover:to-purple-700
                       transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}


