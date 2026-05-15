"use server";

import prisma from "@/lib/config/prisma";
import { stackServerApp } from "@/stack/server";

export default async function cancelBooking({ bookingId }: { bookingId: string }) {
    try {
        const user = await stackServerApp.getUser();

        if (!user) return { error: true, message: "Unauthorized" };

        const booking = await prisma.booking.findFirst({
            where: {
                id: bookingId,
                userId: user.id,
            },
        });

        if (!booking) return { error: true, message: "Booking not found" };
        if (booking.status === "Cancelled") return { error: true, message: "Already cancelled" };

        const service = await prisma.service.findFirst({
            where: {
                id: booking.serviceId,
            },
        });

        if (!service) return { error: true, message: "Service not found" };

        await prisma.$transaction(async (trx) => {
            if (booking.status === "Confirmed" || booking.status === "Pending") {
                await trx.service.update({
                    where: {
                        id: booking.serviceId,
                    },
                    data: {
                        activeBookings: {
                            decrement: 1,
                        },
                    },
                });
            }
            await trx.booking.update({
                where: {
                    id: bookingId,
                },
                data: {
                    status: "Cancelled",
                },
            });
        });

        return { success: true };
    } catch (error) {
        console.log("Error in cancelBooking:", error);
        return { error: true, message: "Something went wrong canceling booking" };
    }
}
