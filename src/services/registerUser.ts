import { Conductor } from "@/types/conductor";
import { hashPassword } from "@/lib/hash"
import { prisma } from "@/lib/prisma";

export async function registerUser(conductor: Conductor): Promise<void> {
    const validateRegister = await prisma.conductor.findUnique({
        where: { numberPhobe: conductor.numberPhobe }
    });
    const validateLicence = await prisma.conductor.findUnique({
        where: { licencia: conductor.licencia }
    })

    if (!conductor.password || conductor.password.length < 6) {
        throw new Error("La contraseña debe tener mínimo 6 caracteres");
    }

    if (conductor.numberPhobe.length !== 10 || conductor.licencia.length !== 10
    ) {
        throw new Error("Caracteres insuficientes")
    }

    if (validateRegister || validateLicence) {
        throw new Error("Usuario ya existe")
    };

    const hashed = await hashPassword(conductor.password)

    await prisma.conductor.create({
        data: {
            nombre: conductor.nombre,
            licencia: conductor.licencia,
            password: hashed,
            numberPhobe: conductor.numberPhobe

        }
    });
};