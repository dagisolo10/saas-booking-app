"use server";

import prisma from "@/lib/config/prisma";
import { getWeekday, hasEnoughTime, isBusinessOpen } from "@/lib/helpers/working-hour";
import { BusinessHours } from "@/lib/types";
import { stackServerApp } from "@/stack/server";
import { Prisma } from "@prisma/client";

interface BookingCreation {
    date: Date;
    serviceId: string;
    businessId: string;
    name: string;
    phone: string;
}

export default async function createBooking({ name, phone, businessId, serviceId, date }: BookingCreation) {
    try {
        const user = await stackServerApp.getUser();

        if (!user) return { error: true, message: "You must be signed in to make a booking." };

        const activeDate = new Date(date);

        if (isNaN(activeDate.getTime())) return { error: true, message: "Invalid date provided." };

        const dbUser = await prisma.user.findUnique({
            where: {
                id: user.id,
            },
            include: {
                bookings: true,
            },
        });

        const isAlreadyTaken = dbUser?.bookings.some((booking) => new Date(booking.date).getTime() === activeDate.getTime());

        if (isAlreadyTaken) return { error: true, message: "You already have a booking scheduled at this exact time." };

        const business = await prisma.business.findUnique({
            where: { id: businessId },
        });

        if (!business) return { error: true, message: "The selected business could not be found." };

        if (business.status !== "Active") return { error: true, message: "This business is currently not accepting bookings." };

        const service = await prisma.service.findFirst({
            where: { id: serviceId, businessId },
        });

        if (!service) return { error: true, message: "The selected service could not be found." };

        if (!service.duration) return { error: true, message: "This service has an invalid or missing duration." };

        const isoString = activeDate.toISOString();
        const weekDay = getWeekday(isoString);

        const isOpen = isBusinessOpen(business.hours as BusinessHours, weekDay, isoString);
        if (!isOpen) return { error: true, message: `This business is closed during the selected time for ${service.name}. Please pick another slot.` };

        const enoughTime = hasEnoughTime(business.hours as BusinessHours, weekDay, isoString, service.duration);
        if (!enoughTime) return { error: true, message: "The selected time doesn’t leave enough time before closing. Please choose an earlier slot." };

        const booking = await prisma.booking.create({
            data: {
                userId: user.id,
                date: isoString,
                serviceId,
                phone,
                name,
            },
            include: { service: true },
        });

        return booking;
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return { error: true, message: "That time slot is already booked. Please choose another time." };
        }
        console.error("Error in createBooking:", error);
        return { error: true, message: "An unexpected error occurred while creating your booking. Please try again." };
    }
}
