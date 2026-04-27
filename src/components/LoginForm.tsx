'use client'
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Swal from "sweetalert2"


export default function LoginForm() {
  const [numberPhobe, SetnumberPhobe] = useState("");
  const [password, Setpassword] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    try {
      e.preventDefault();

      const res = await fetch("/api/login", {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ numberPhobe, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "error");
      };

      await Swal.fire({
        title: `Bienvenido`,
        text: 'Bienvenido',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });

      localStorage.setItem("usuario-logueado", JSON.stringify( data.user ));

      if (data.user.role === "ADMIN") {
        router.push("/dashboard");
      } 
      if(data.user.role ==="CONDUCTOR"){
        router.push("/conductores")
      } ;   
  

    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Error inesperado";

      console.error("LOGIN ERROR FRONT:", error);

      await Swal.fire({
        title: "Error",
        text: message,
        icon: "error",
      });
    }
  }




  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-5xl grid grid-cols-2 bg-[#0b0f14] rounded-2xl overflow-hidden shadow-2xl">

      
        <div className="p-12 flex flex-col justify-center">
          <h2 className="text-yellow-400 font-semibold tracking-widest">
            TRUX LOGISTICS
          </h2>

          <h1 className="text-3xl font-bold mt-4">
            System Login
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Access the command center
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">

            <input
              value={numberPhobe}
              onChange={(e) => SetnumberPhobe(e.target.value)}
              placeholder="Número de teléfono"
              className="w-full p-3 bg-[#111827] rounded-lg border border-gray-700 focus:border-yellow-400 outline-none"
            />

            <input
              value={password}
              onChange={(e) => Setpassword(e.target.value)}
              type="password"
              placeholder="Password"
              className="w-full p-3 bg-[#111827] rounded-lg border border-gray-700 focus:border-yellow-400 outline-none"
            />

            <button
              type="submit"
              className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-300 transition"
            >
              Access System →
            </button>
            <Link href="/register">
              Crear Cuenta
            </Link>
          </form>
        </div>

       
        <div className="relative bg-gradient-to-br from-[#0f172a] to-black p-10 flex flex-col justify-center gap-6">

          <div className="bg-[#111827] p-6 rounded-xl shadow-lg">
            <p className="text-xs text-yellow-400">SECURITY STATUS</p>
            <h3 className="text-sm text-gray-400 mt-2">AUTH MODULE</h3>
            <p className="text-3xl font-bold mt-2 text-green-400">
              ACTIVE
            </p>
          </div>

          <div className="bg-[#111827] p-6 rounded-xl">
            <p className="text-sm text-gray-400">SYSTEM INTEGRITY</p>
            <p className="text-3xl font-bold text-yellow-400 mt-2">
              100%
            </p>
          </div>

          <div className="absolute bottom-6 left-10 text-xs text-gray-500">
            KINETIC PRECISION • AUTHENTICATION CORE
          </div>
        </div>

      </div>
    </div>
  );
};