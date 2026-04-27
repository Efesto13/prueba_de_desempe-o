"use client";

import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { getConductores, deleteConductor } from "@/services/dashboard";
import AdminSidebar from "@/components/SideBard";

type Conductor = {
  id: string;
  nombre: string;
  numberPhobe: string;
  role: string;
};

export default function Dashboard() {
  const [conductores, setConductores] = useState<Conductor[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      setLoading(true);
      const data = await getConductores();
      setConductores(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleDelete(id: string) {
    const confirm = await Swal.fire({
      title: "¿Eliminar conductor?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí",
    });

    if (!confirm.isConfirmed) return;

    await deleteConductor(id);

    setConductores((prev) =>
      prev.filter((c) => c.id !== id)
    );

    Swal.fire("Eliminado", "", "success");
  }

  return (
    <div className="flex min-h-screen bg-[#05080d] text-white">

    
      <AdminSidebar />


      <div className="flex-1 p-10">

        <h1 className="text-3xl font-bold mb-8">
          DashBoard
        </h1>

        {loading ? (
          <p className="text-gray-400">Cargando...</p>
        ) : (
          <div className="grid grid-cols-2 gap-6">

            {conductores.map((c) => (
              <div
                key={c.id}
                className="bg-[#0b0f14] border border-gray-800 p-5 rounded-xl flex justify-between items-center"
              >

                <div>
                  <p className="font-semibold">{c.nombre}</p>
                  <p className="text-sm text-gray-400">
                    {c.numberPhobe}
                  </p>

                  <span className="text-xs text-yellow-400">
                    {c.role}
                  </span>
                </div>

                <button
                  onClick={() => handleDelete(c.id)}
                  className="bg-red-500 hover:bg-red-400 px-3 py-1 rounded text-sm"
                >
                  Eliminar
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}