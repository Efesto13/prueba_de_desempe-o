"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type User = {
  nombre?: string;
  numberPhobe?: string;
  role?: "ADMIN" | "CONDUCTOR";
};

export default function Sidebar() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const loadUser = () => {
      try {
        const stored = localStorage.getItem("usuario-logueado");
        setUser(stored ? JSON.parse(stored) : null);
      } catch {
        setUser(null);
      }
    };

    loadUser();
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  async function logout() {
    await fetch("/api/logout", {
      method: "POST",
      credentials: "include",
    });

    localStorage.removeItem("usuario-logueado");
    localStorage.removeItem("usuario-registrado");

    setUser(null);
    router.push("/login");
  }

  return (
    <div className="h-screen w-64 bg-[#0b0f14] border-r border-gray-800 flex flex-col justify-between text-white">

    
      <div className="p-6">

        <h1 className="text-yellow-400 font-bold tracking-widest">
          TRUX
        </h1>

      
        <div className="mt-10 bg-[#111827] p-4 rounded-xl border border-gray-700">

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
              {user?.nombre?.charAt(0) || "U"}
            </div>

            <div>
              <p className="text-sm font-semibold">
                {user?.nombre || "Sin usuario"}
              </p>
              <p className="text-xs text-gray-400">
                {user?.numberPhobe}
              </p>
            </div>
          </div>

        
          {user?.role && (
            <div className="mt-3 text-xs px-2 py-1 inline-block rounded bg-black border border-gray-700 text-yellow-400">
              {user.role}
            </div>
          )}

        
          <button
            onClick={() => router.push("/perfil")}
            className="mt-4 w-full bg-yellow-400 text-black text-sm py-2 rounded hover:bg-yellow-300 transition"
          >
            Editar perfil
          </button>

        </div>


        <div className="mt-10 space-y-3 text-sm text-gray-400">

          <button
            onClick={() => router.push("/")}
            className="block hover:text-white"
          >
          </button>

        </div>

      </div>


      <div className="p-6">

        <button
          onClick={logout}
          className="w-full bg-red-500 hover:bg-red-400 text-white text-sm py-2 rounded"
        >
          Cerrar sesión
        </button>

      </div>
    </div>
  );
}