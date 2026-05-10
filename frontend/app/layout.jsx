"use client";

import "./globals.css";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";

export default function RootLayout({ children }) {
  const [isAuth, setIsAuth] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (pathname !== "/login") {
      if (!token) {
        router.push("/login");
      } else {
        setIsAuth(true);
      }
    } else {
      setIsAuth(false);
    }
  }, [pathname]);

  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800">
        <div className="flex min-h-screen">

          {/* ✅ SIDEBAR */}
          {isAuth && (
            <aside className="w-64 bg-white shadow-md p-5">
              <h2 className="text-xl font-bold mb-6">⚓ Marine Panel</h2>

              <nav className="space-y-3">
                <Link
                  href="/dashboard"
                  className="block hover:text-blue-500"
                >
                  Dashboard
                </Link>

                <Link
                  href="/tasks"
                  className="block hover:text-blue-500"
                >
                  Tasks
                </Link>

                <Link
                  href="/drills"
                  className="block hover:text-blue-500"
                >
                  Drills
                </Link>
              </nav>

              {/* LOGOUT */}
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  localStorage.removeItem("role");
                  router.push("/login");
                }}
                className="mt-6 bg-red-500 text-white px-3 py-2 rounded"
              >
                Logout
              </button>
            </aside>
          )}

          {/* MAIN */}
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}