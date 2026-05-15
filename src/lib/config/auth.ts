"use server";
import prisma from "@/lib/config/prisma";

export async function getUser(id: string) {
    const user = await prisma.user.findUnique({
        where: { id },
    });
    return user;
}
