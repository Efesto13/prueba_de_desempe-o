import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";


export async function GET() {
  const conductores = await prisma.conductor.findMany();
  return NextResponse.json(conductores);
}


export async function DELETE(req: Request) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json(
      { message: "ID requerido" },
      { status: 400 }
    );
  }

  await prisma.conductor.delete({
    where: { id },
  });

  return NextResponse.json({ message: "Eliminado" });
}