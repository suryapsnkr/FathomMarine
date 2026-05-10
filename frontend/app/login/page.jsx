"use client";

import { useState } from "react";
import { api } from "../../services/api";
import { useRouter } from "next/navigation";

export default function Login() {
    const [form, setForm] = useState({});
    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await api.post("/auth/login", form);

            localStorage.setItem("token", res.data.access_token);
            localStorage.setItem("user_id", res.data.user_id);
            localStorage.setItem("role", res.data.role);

            window.location.href = "/dashboard";
        } catch (err) {
            alert("Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">

            {/* Card */}
            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

                {/* Title */}
                <h1 className="text-3xl font-bold text-center text-white mb-2">
                    ⚓ FathomMarine
                </h1>
                <p className="text-center text-gray-300 text-sm mb-6">
                    Maritime Operations Login
                </p>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-5">

                    {/* Username */}
                    <div>
                        <label className="text-sm text-gray-300">Username</label>
                        <input
                            placeholder="Enter username"
                            className="w-full mt-1 p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            onChange={e =>
                                setForm({ ...form, username: e.target.value })
                            }
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="text-sm text-gray-300">Password</label>
                        <input
                            placeholder="Enter password"
                            type="password"
                            className="w-full mt-1 p-3 rounded-lg bg-white/10 text-white border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            onChange={e =>
                                setForm({ ...form, password: e.target.value })
                            }
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full bg-cyan-500 hover:bg-cyan-600 transition text-white font-semibold py-3 rounded-lg shadow-lg"
                    >
                        Login
                    </button>
                </form>

                {/* Footer */}
                <p className="text-center text-xs text-gray-400 mt-6">
                    Secure access system for maritime operations
                </p>
            </div>
        </div>
    );
}