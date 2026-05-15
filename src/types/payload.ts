import { Prisma } from "@prisma/client";

export type CreateBusinessPayload = Prisma.BusinessCreateInput;
export type CreateServicePayload = Prisma.ServiceCreateInput
export type CreateBookingPayload = Prisma.BookingCreateInput;

export type UpdateBusinessPayload = Prisma.BusinessUpdateInput;
export type UpdateServicePayload = Prisma.ServiceUpdateInput;
export type UpdateBookingPayload = Prisma.BookingUpdateInput;
