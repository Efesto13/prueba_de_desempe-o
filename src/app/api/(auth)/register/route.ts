import { registerUser } from "@/services/registerUser";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const {nombre, licencia, password, numberPhobe} = await req.json();

       
        if(!numberPhobe || !password){
             return NextResponse.json(
                { message: "Parametros sin llenar" },
                { status: 400 }
            );
        };

        await registerUser({nombre, licencia , password, numberPhobe});
        return NextResponse.json(
            { message: "Registrado" },
            { status: 201 }
        );
    } catch (error: unknown) {
         const message = error instanceof Error ? error.message : "Error inesperado";

        const statusCode = message.includes("existente") ? 409 : 500;

        return NextResponse.json(
            { message },
            { status: statusCode }
        );
    };
};
