export async function getConductores() {
  const res = await fetch("/api/dashboard");

  if (!res.ok) throw new Error("Error al obtener conductores");

  return res.json();
}

export async function deleteConductor(id: string) {
  const res = await fetch("/api/dashboard", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id }),
  });

  if (!res.ok) throw new Error("Error al eliminar conductor");

  return res.json();
}