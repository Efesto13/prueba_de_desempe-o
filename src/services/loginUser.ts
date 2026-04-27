import {prisma} from "@/lib/prisma";
import { compareHashed } from "@/lib/hash";
import { generateAccessToken, generateRefreshToken } from "@/lib/jwt";

export async function loginUser({numberPhobe, password}:{numberPhobe:string, password:string} ){
    
    
    const validateUser = await prisma.conductor.findUnique({
        where: {numberPhobe: numberPhobe}
    });

    if(!validateUser){
        throw new Error("Usuario no encontrado")
    };

    const validateHash = await compareHashed(password, validateUser.password);

    if(!validateHash){
        throw new Error("Contraseña incorrecta")
    };

    const payload ={
        id: validateUser.id,
        numberPhobe: validateUser.numberPhobe,
        role: validateUser.role
    }

    return{

        accessToken: await generateAccessToken(payload),
        refreshToken: await generateRefreshToken(payload),
        user:{
            id: validateUser.id,
            nombre: validateUser.nombre,
            numberPhobe: validateUser.numberPhobe,
            role: validateUser.role 
        }
    };
};