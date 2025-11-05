"use client";

import { useTask } from "../context/TaskContext";
import Image from "next/image";

export default function TeamPage() {
  const { members, tasks } = useTask();

  // Static fallback avatars (stored in /public/avatars)
  const staticAvatars = [
    "/public/d&d.jpeg",
    "/public/nodejs.png",
    "/public/www.png",
    
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
        Team Members
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {members.map((member, index) => {
          const assigned = tasks.filter(
            (task) => task.assigneeId === member.id
          ).length;

          // Pick static avatar if none exists
          const avatar =
            member.avatar ||
            staticAvatars[index % staticAvatars.length] ||
            "/avatars/default.png";

          return (
            <div
              key={member.id}
              className="bg-white dark:bg-gray-800 shadow rounded-xl p-6 flex items-center gap-4 hover:shadow-lg transition"
            >
              <Image
                src={avatar}
                alt={member.name}
                width={64}
                height={64}
                className="rounded-full object-cover border border-gray-200 dark:border-gray-700"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {member.role}
                </p>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                  <strong>{assigned}</strong> assigned tasks
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
