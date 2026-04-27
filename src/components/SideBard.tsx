"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type User = {
  nombre?: string;
  role?: "ADMIN" | "CONDUCTOR";
};

export default function AdminSidebar() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("usuario-logueado");

    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  return (
    <div className="w-64 min-h-screen bg-[#0b0f14] border-r border-gray-800 flex flex-col justify-between p-6">


      <div>

        <h1 className="text-yellow-400 font-bold tracking-widest text-lg">
          TRUX SYSTEM
        </h1>


        <div className="mt-8 bg-[#111827] p-4 rounded-lg">
          <p className="text-sm text-gray-400">Administrador</p>
          <p className="text-white font-semibold">
            {user?.nombre || "Admin"}
          </p>

          <span className="text-xs text-yellow-400">
            {user?.role}
          </span>
        </div>
    
      </div>
      <div className="text-xs text-gray-500">
        TRUX LOGISTICS ©
      </div>

    </div>
  );
}