import { loginUser } from "@/services/loginUser";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { numberPhobe , password } = await req.json();

        if (!numberPhobe || !password) {
            throw new Error("Campos invalidos")
        };

        const user = await loginUser({  numberPhobe , password });


        const res = NextResponse.json({
            message: "Login correcto",
            accessToken: user.accessToken,
            user: user.user
        });

        res.cookies.set("refreshToken", user.refreshToken, {
            httpOnly: true,
            path: "/",
            maxAge: 60 * 60 * 24 * 7
        });

        return res;

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Error inesperado";

        return NextResponse.json(
            { message },
            { status: 401 }
        );
    }
}