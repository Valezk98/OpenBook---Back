import { z } from "zod";

const isAtLeast13 = (value) => {
    const birthDate = new Date(value);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }

    return age >= 13;
};

export const ssRegisterSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "El nombre debe tener al menos 3 caracteres")
        .max(20, "El nombre no puede superar los 20 caracteres"),

    email: z.email("Ingresa un correo electrónico válido"),

    password: z.string()
        .min(8, "La contraseña debe tener al menos 8 caracteres"),

    birthDate: z.iso.date("Ingresa una fecha de nacimiento válida")
        .refine((value) => new Date(value) <= new Date(), "La fecha de nacimiento no puede ser futura")
        .refine(isAtLeast13, "Debes tener al menos 13 años"),
});
