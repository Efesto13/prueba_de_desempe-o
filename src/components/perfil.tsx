"use client";

import { useEffect, useState } from "react";
import { updateProfile } from "@/services/perfil";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [nombre, setNombre] = useState("");
  const [numberPhobe, setNumberPhobe] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState("");

  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("usuario-logueado");

    if (!stored) {
      router.push("/login");
      return;
    }

    const user = stored ? JSON.parse(stored) : null;
    setUserId(user.id);
    setNombre(user.nombre || "");
    setNumberPhobe(user.numberPhobe || "");
  }, []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();

    try {
      const res = await updateProfile({
        id: userId,
        nombre,
        numberPhobe,
        password: password || undefined,
      });

      localStorage.setItem("usuario-logueado", JSON.stringify(res.user));

      await Swal.fire({
        title: "Cambios guardados",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

    } catch (error: any) {
      Swal.fire({
        title: "Error",
        text: error.message,
        icon: "error",
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#05080d] text-white flex">

     
      <div className="w-64 bg-[#0b0f14] border-r border-gray-800 p-6 flex flex-col justify-between">
        <div>
          <h1 className="text-yellow-400 font-bold tracking-widest">
            TRUX
          </h1>

          <div className="mt-10 space-y-3 text-sm text-gray-400">
            <p className="text-yellow-400">Perfil</p>
          </div>
        </div>

        <button
          onClick={() => router.push("/conductores")}
          className="text-xs text-gray-500 hover:text-white"
        >
          ← Volver
        </button>
      </div>

      
      <div className="flex-1 p-10 space-y-8">

        
        <div>
          <h2 className="text-3xl font-bold">Perfil</h2>
          <p className="text-gray-400 text-sm">
            Gestiona tu información personal
          </p>
        </div>

        
        <div className="bg-[#0b0f14] border border-gray-800 rounded-xl p-6 flex items-center justify-between">

          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-yellow-400 flex items-center justify-center text-black font-bold">
              {nombre?.charAt(0) || "U"}
            </div>

            <div>
              <p className="font-semibold">{nombre}</p>
              <p className="text-sm text-gray-400">{numberPhobe}</p>
            </div>
          </div>

          <div className="text-green-400 text-sm font-semibold">
            ● Activo
          </div>
        </div>

    
        <form
          onSubmit={handleSave}
          className="bg-[#0b0f14] border border-gray-800 rounded-xl p-8 max-w-xl space-y-5"
        >
          <h3 className="text-lg font-semibold text-yellow-400">
            Configuración
          </h3>

          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre"
            className="w-full p-3 bg-[#111827] border border-gray-700 rounded-lg focus:border-yellow-400 outline-none"
          />

          <input
            value={numberPhobe}
            onChange={(e) => setNumberPhobe(e.target.value)}
            placeholder="Teléfono"
            className="w-full p-3 bg-[#111827] border border-gray-700 rounded-lg focus:border-yellow-400 outline-none"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Nueva contraseña"
            className="w-full p-3 bg-[#111827] border border-gray-700 rounded-lg focus:border-yellow-400 outline-none"
          />

          <button
            type="submit"
            className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300"
          >
            Guardar cambios
          </button>
        </form>

      </div>
    </div>
  );
}