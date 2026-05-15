"use server";
import prisma from "@/lib/config/prisma";
import { stackServerApp } from "@/stack/server";
import { Role } from "@prisma/client";

export default async function updateRole(role: Role) {
    const user = await stackServerApp.getUser();

    if (!user) return;

    await prisma.user.update({
        where: {
            id: user.id,
        },
        data: {
            role,
        },
    });
}
