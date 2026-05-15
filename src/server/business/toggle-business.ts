"use server";
import prisma from "@/lib/config/prisma";
import { stackServerApp } from "@/stack/server";
import { revalidatePath } from "next/cache";

export default async function toggleBusiness({ businessId }: { businessId: string }) {
    try {
        const user = await stackServerApp.getUser();

        if (!user) return { error: true, message: "Unauthorized" };

        const business = await prisma.business.findFirst({
            where: { id: businessId, ownerId: user.id },
        });

        if (!business) return { error: true, message: "Business not found or not owned by you" };

        if (business.status === "Closed") return { error: true, message: "Closed businesses cannot be toggled." };

        const newStatus = business.status === "Paused" ? "Active" : "Paused";

        if (newStatus === "Paused") {
            const activeBookings = await prisma.booking.findFirst({
                where: {
                    service: { businessId },
                    status: "Confirmed",
                },
            });

            if (activeBookings) return { error: true, message: "Cannot pause business with active bookings" };

            await prisma.$transaction([
                prisma.booking.updateMany({
                    where: {
                        service: { businessId },
                        status: "Pending",
                    },
                    data: { status: "Cancelled" },
                }),
                prisma.business.update({
                    where: { id: businessId },
                    data: { status: newStatus },
                }),
            ]);
        } else {
            await prisma.business.update({
                where: { id: businessId },
                data: { status: newStatus },
            });
        }

        revalidatePath("/business/my-businesses");

        return { success: true, status: newStatus };
    } catch (error) {
        console.log("Error in toggleBusiness:", error);
        return { error: true, message: "Something went wrong pausing business" };
    }
}
