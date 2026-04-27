import Link from "next/link";

export default function Home() {
  return (
     <div className="min-h-screen bg-black text-white flex items-center justify-center relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-[600px] h-[600px] bg-yellow-400/10 rounded-full blur-3xl top-[-200px] left-[-200px]" />
      <div className="absolute w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl bottom-[-200px] right-[-200px]" />

      {/* CONTAINER */}
      <div className="text-center z-10">

        <h1 className="text-4xl font-bold tracking-widest text-yellow-400">
          TRUX SYSTEM
        </h1>

        <p className="text-gray-400 mt-3 text-sm">
          Command Center Access Gateway
        </p>

        <div className="mt-10 flex flex-col gap-4">

      
          <button
   
            className="px-10 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition"
          > <Link href="/login">
              Inicia sesión 
            </Link>
          </button>

        
          <button
           
            className="px-10 py-3 border border-gray-600 text-white rounded-lg hover:border-yellow-400 hover:text-yellow-400 transition"
          ><Link href="/register">
              Crear Cuenta
            </Link>
          </button>

        </div>

        <p className="text-xs text-gray-500 mt-10">
          Secure logistics infrastructure v2.0
        </p>

      </div>
    </div>
  );
}
