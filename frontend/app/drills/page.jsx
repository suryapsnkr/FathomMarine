"use client";

import { useEffect, useState } from "react";
import { api } from "../../services/api";

export default function Drills() {
  const [drills, setDrills] = useState([]);
  const [loading, setLoading] = useState(false);

  const role =
    typeof window !== "undefined" && localStorage.getItem("role");

  const [form, setForm] = useState({
    type: "",
    ship: "",
    scheduled_date: "",
  });

  const fetchDrills = async () => {
    try {
      const res = await api.get("/drills");
      setDrills(res.data);
    } catch (err) {
      console.error("Error fetching drills:", err);
    }
  };

  useEffect(() => {
    fetchDrills();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ ADMIN ONLY CREATE DRILL
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (role !== "admin") {
      alert("Only admin can create drills");
      return;
    }

    try {
      await api.post("/drills", {
        type: form.type,
        ship: form.ship,
        scheduled_date: new Date(form.scheduled_date),
      });

      setForm({
        type: "",
        ship: "",
        scheduled_date: "",
      });

      fetchDrills();
    } catch (err) {
      console.error(err);
      alert("Failed to create drill");
    }
  };

  // ✅ FIXED ATTENDANCE (same logic as your working version)
  const markAttendance = async (drillId, attended) => {
    const userId = localStorage.getItem("user_id");

    if (!userId) {
      alert("⚠️ Please login first");
      window.location.href = "/login";
      return;
    }

    setLoading(true);

    try {
      await api.post("/participation", {
        drill_id: drillId,   // 🔥 IMPORTANT: NO String()
        crew_id: userId,
        attended: attended,
      });

      alert(attended ? "✅ Marked Present" : "❌ Marked Absent");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Error marking attendance");
    }

    setLoading(false);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        🧯 Safety Drills
      </h1>

      {/* ✅ ADMIN FORM ONLY */}
      {role === "admin" && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 rounded-xl shadow mb-6 space-y-4"
        >
          <h2 className="font-semibold text-lg">
            Create New Drill
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <input
              name="type"
              value={form.type}
              placeholder="Drill Type"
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
              type="datetime-local"
              name="scheduled_date"
              value={form.scheduled_date}
              onChange={handleChange}
              className="border p-2 rounded col-span-2"
              required
            />
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            + Create Drill
          </button>
        </form>
      )}

      {/* DRILL LIST */}
      <div className="grid md:grid-cols-2 gap-4">
        {drills.length === 0 ? (
          <p>No drills found</p>
        ) : (
          drills.map((d) => (
            <div
              key={d._id}
              className="bg-white p-4 rounded-xl shadow"
            >
              <h3 className="font-semibold text-lg">
                {d.type}
              </h3>

              <p className="text-sm text-gray-500">
                🚢 Ship: {d.ship}
              </p>

              <p className="text-sm text-gray-400">
                ⏰ {new Date(d.scheduled_date).toLocaleString()}
              </p>

              {/* ATTENDANCE */}
              <div className="mt-4 space-x-3">
                <button
                  disabled={loading}
                  onClick={() =>
                    markAttendance(d._id, true)
                  }
                  className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600"
                >
                  Present
                </button>

                <button
                  disabled={loading}
                  onClick={() =>
                    markAttendance(d._id, false)
                  }
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                >
                  Absent
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}