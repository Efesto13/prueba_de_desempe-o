'use client'
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Swal from "sweetalert2"

export default function RegisterForm() {
    const [nombre, Setnombre] = useState("");
    const [numberPhobe, SetnumberPhobe] = useState("");
    const [licencia, Setlicencia] = useState("");
    const [password, Setpassword] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        try {
            e.preventDefault();

            const res = await fetch("/api/register", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nombre, licencia, numberPhobe, password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "error");
            };

            await Swal.fire({
                title: '¡Registro Exitoso!',
                text: 'Tu cuenta ha sido creada.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false,
            });

            localStorage.setItem("usuario-registrado", JSON.stringify({ nombre }));
            router.push('/login');

        } catch (error: unknown) {

            const errorMessage = error instanceof Error ? error.message : "Ocurrió un problema";

            Swal.fire({
                title: 'Error',
                text: errorMessage,
                icon: 'error',
                confirmButtonText: 'Reintentar',
            });
        }
    }

    return(
       <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="w-full max-w-5xl grid grid-cols-2 bg-[#0b0f14] rounded-2xl overflow-hidden shadow-2xl">

        {/* LEFT SIDE */}
        <div className="p-12 flex flex-col justify-center">
          <h2 className="text-yellow-400 font-semibold tracking-widest">
            TRUX LOGISTICS
          </h2>

          <h1 className="text-3xl font-bold mt-4">
            Conductor Register
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Enter driver credentials to initialize system
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">

            <input
              value={nombre}
              onChange={(e) => Setnombre(e.target.value)}
              placeholder="Nombre"
              className="w-full p-3 bg-[#111827] rounded-lg border border-gray-700 focus:border-yellow-400 outline-none"
            />

            <input
              value={numberPhobe}
              onChange={(e) => SetnumberPhobe(e.target.value)}
              placeholder="Número de teléfono"
              className="w-full p-3 bg-[#111827] rounded-lg border border-gray-700 focus:border-yellow-400 outline-none"
            />

            <input
              value={licencia}
              onChange={(e) => Setlicencia(e.target.value)}
              placeholder="Licencia"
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
              Create Account →
            </button>
            <Link href="/login">
              Iniciar sesion
            </Link>
          </form>
        </div>

      
        <div className="relative bg-gradient-to-br from-[#0f172a] to-black p-10 flex flex-col justify-center gap-6">

          <div className="bg-[#111827] p-6 rounded-xl shadow-lg">
            <p className="text-xs text-yellow-400">REAL-TIME SYSTEM</p>
            <h3 className="text-sm text-gray-400 mt-2">FLEET STATUS</h3>
            <p className="text-4xl font-bold mt-2">
              84.2 <span className="text-yellow-400 text-xl">Mph</span>
            </p>
          </div>

          <div className="bg-[#111827] p-6 rounded-xl">
            <p className="text-sm text-gray-400">ROUTE EFFICIENCY</p>
            <p className="text-3xl font-bold text-yellow-400 mt-2">98%</p>
          </div>
        

          <div className="absolute bottom-6 left-10 text-xs text-gray-500">
            KINETIC PRECISION • LOGISTICS CONTROL SYSTEM
          </div>
        </div>

      </div>
    </div>
    );
};