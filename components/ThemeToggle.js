"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    console.log("Theme set to:", newTheme); // Debug log
  };

  if (!mounted) {
    return (
      <button className="px-3 py-1 rounded-lg bg-white/20 text-sm">
        Loading...
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 transition text-sm"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}