import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/hash";
import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
  const body = await req.json();

  const { id, nombre, numberPhobe, password } = body;

  const data: any = {};

  if (nombre) data.nombre = nombre;
  if (numberPhobe) data.numberPhobe = numberPhobe;
  if (password) data.password = await hashPassword(password);

  const user = await prisma.conductor.update({
    where: { id },
    data,
  });

  return NextResponse.json({ user });
}