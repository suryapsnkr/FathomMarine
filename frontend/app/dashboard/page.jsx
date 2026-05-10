"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/dashboard")
      .then(res => setData(res.data))
      .catch(err => console.error("Dashboard API error:", err));
  }, []);

  if (!data) return <p>Loading...</p>;

  // ✅ SAFE DATA HANDLING
  const chartData = [
    {
      name: "Task Compliance",
      value: Number(data.task_compliance) || 0
    },
    {
      name: "Drill Compliance",
      value: Number(data.drill_compliance) || 0
    }
  ];

  const COLORS = ["#00C49F", "#FF8042"];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Compliance Dashboard</h1>

      {/* ✅ CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-blue-500 text-white p-5 rounded shadow">
          <h3>Overall</h3>
          <p className="text-2xl font-bold">
            {(Number(data.overall) || 0).toFixed(2)}%
          </p>
        </div>

        <div className="bg-red-500 text-white p-5 rounded shadow">
          <h3>Overdue Tasks</h3>
          <p className="text-2xl font-bold">
            {Number(data.overdue_tasks) || 0}
          </p>
        </div>

        <div className="bg-yellow-500 text-white p-5 rounded shadow">
          <h3>Missed Drills</h3>
          <p className="text-2xl font-bold">
            {Number(data.missed_drills) || 0}
          </p>
        </div>
      </div>

      {/* ✅ CHART */}
      <div className="bg-white p-6 shadow rounded">
        <h2 className="mb-4 font-semibold">Compliance Breakdown</h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>

            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}