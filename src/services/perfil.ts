
export async function updateProfile(data: {
  id: string;
  nombre?: string;
  numberPhobe?: string;
  password?: string;
}) {
  const res = await fetch("/api/perfil", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message);
  }

  return result;
}
