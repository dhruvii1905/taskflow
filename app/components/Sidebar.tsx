"use client";
import Link from "next/link";
import { useState } from "react";
import { LayoutDashboard, ListChecks, Users, Menu } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  const links = [
    { href: "/", label: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { href: "/tasks", label: "Tasks", icon: <ListChecks size={20} /> },
    { href: "/team", label: "Team", icon: <Users size={20} /> },
  ];

  return (
    <aside
      className={`${
        open ? "w-64" : "w-16"
      } bg-white border-r border-gray-200 text-gray-800 transition-all duration-300 h-screen sticky top-0 flex flex-col shadow-sm`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <h2
          className={`text-xl font-semibold tracking-tight ${
            !open && "hidden"
          }`}
        >
          TaskFlow
        </h2>
        <button
          onClick={() => setOpen(!open)}
          className="p-1 rounded-md hover:bg-gray-100 transition"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 mt-4">
        {links.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-3 p-3 mx-2 rounded-lg hover:bg-gray-100 hover:text-indigo-600 transition"
          >
            {icon}
            <span
              className={`${
                !open && "hidden"
              } text-sm font-medium whitespace-nowrap`}
            >
              {label}
            </span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
