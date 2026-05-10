"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    ship: "",
    assigned_to: "",
    due_date: "",
  });

  const role =
    typeof window !== "undefined" && localStorage.getItem("role");

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", { ...form, status: "Pending" });
      setForm({
        title: "",
        ship: "",
        assigned_to: "",
        due_date: "",
      });
      fetchTasks();
    } catch (err) {
      alert("Failed to create task");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}`, { status });
      fetchTasks();
    } catch (err) {
      alert("Failed to update task");
    }
  };

  const statusColor = (status) => {
    if (status === "Completed")
      return "bg-green-100 text-green-600";
    if (status === "In Progress")
      return "bg-yellow-100 text-yellow-600";
    return "bg-gray-200 text-gray-600";
  };

  if (loading) {
    return <p className="p-4">Loading tasks...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        ⚙️ Maintenance Tasks
      </h1>

      {/* ✅ ADMIN ONLY FORM */}
      {role === "admin" && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-xl shadow mb-6 space-y-4"
        >
          <h2 className="font-semibold text-lg">
            Create New Task
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <input
              name="title"
              value={form.title}
              placeholder="Task Title"
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />

            <input
              name="ship"
              value={form.ship}
              placeholder="Ship Name"
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />

            <input
              name="assigned_to"
              value={form.assigned_to}
              placeholder="Assigned Crew"
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />

            <input
              type="datetime-local"
              name="due_date"
              value={form.due_date}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            + Create Task
          </button>
        </form>
      )}

      {/* TASK LIST */}
      <div className="grid md:grid-cols-2 gap-4">
        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">
                  {task.title}
                </h3>

                <span
                  className={`px-3 py-1 text-sm rounded ${statusColor(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </div>

              <div className="mt-2 text-sm text-gray-500 space-y-1">
                <p>🚢 Ship: {task.ship}</p>
                <p>👨‍✈️ Crew: {task.assigned_to}</p>
                <p>
                  ⏰ Due:{" "}
                  {new Date(task.due_date).toLocaleString()}
                </p>
              </div>

              <div className="mt-4 space-x-2">
                <button
                  onClick={() =>
                    updateStatus(task._id, "In Progress")
                  }
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Start
                </button>

                <button
                  onClick={() =>
                    updateStatus(task._id, "Completed")
                  }
                  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Complete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}