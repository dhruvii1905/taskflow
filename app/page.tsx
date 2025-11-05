"use client";

import React from "react";
import { useTask } from "./context/TaskContext";
import ChartDonut from "./components/ChartDonut";
import Card from "./components/Card";

export default function DashboardPage() {
  const { tasks } = useTask();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === "Done").length;
  const pending = total - completed;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card title="Total Tasks" value={total.toString()} />
        <Card title="Completed" value={completed.toString()} />
        <Card title="Pending" value={pending.toString()} />
      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Task Completion Overview</h2>
        <ChartDonut tasks={[]} />
      </div>
    </div>
  );
}
