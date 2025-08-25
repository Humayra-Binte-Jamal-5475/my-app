"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 dark:from-indigo-900 dark:via-purple-900 dark:to-pink-900 text-white shadow-lg sticky top-0 z-50 transition-colors duration-700">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-3xl font-extrabold">My Store</h1>
        <div className="flex items-center space-x-6 text-lg font-medium">
          <a href="/">Home</a>
          <a href="/products">Products</a>
          {session ? (
            <>
              <a href="/add-product">Add Product</a>
              <button onClick={() => signOut()} className="hover:text-yellow-300">
                Logout
              </button>
            </>
          ) : (
            <button onClick={() => signIn()} className="hover:text-yellow-300">
              Login
            </button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}



