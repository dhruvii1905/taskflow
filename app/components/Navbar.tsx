"use client";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow">
      <h1 className="font-semibold text-lg dark:text-white">TaskFlow Dashboard</h1>
      <button
        onClick={() => setDark(!dark)}
        className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </header>
  );
}
