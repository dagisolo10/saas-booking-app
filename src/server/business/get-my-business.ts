"use server";
import prisma from "@/lib/config/prisma";
import { stackServerApp } from "@/stack/server";

export async function getMyBusinesses() {
    try {
        const user = await stackServerApp.getUser();

        if (!user) return { error: true, message: "Unauthorized" };

        return await prisma.business.findMany({
            where: {
                ownerId: user?.id,
            },
            include: {
                services: true,
            },
        });
    } catch (error) {
        console.log("Error in getMyBusinesses:", error);
        return { error: true, message: "Something went wrong fetching my businesses" };
    }
}

export async function getMyBusinessById(id: string) {
    try {
        const user = await stackServerApp.getUser();

        if (!user) return { error: true, message: "Unauthorized" };

        return await prisma.business.findFirst({
            where: {
                id,
                ownerId: user?.id,
            },
            include: {
                services: true,
            },
        });
    } catch (error) {
        console.log("Error in getMyBusinessById:", error);
        return { error: true, message: "Something went wrong fetching my business" };
    }
}

export async function getMyTopBusinesses() {
    try {
        const user = await stackServerApp.getUser();

        if (!user) return { error: true, message: "Unauthorized" };

        return await prisma.business.findMany({
            where: {
                ownerId: user?.id,
            },
            orderBy: {
                rating: "desc",
            },
            include: {
                services: true,
            },
            take: 8,
        });
    } catch (error) {
        console.log("Error in getTopBusinesses:", error);
        return { error: true, message: "Something went wrong fetching my top businesses" };
    }
}
