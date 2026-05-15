import { getUser } from "@/lib/config/auth";
import { stackServerApp } from "@/stack/server";
import { Business } from "@prisma/client";
import { MapPin, Phone, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import RatingStars from "../rating-stars";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

export default async function BusinessHeader({ business }: { business: Business }) {
    const stackUser = await stackServerApp.getUser();

    if (!stackUser) return null;

    const user = await getUser(stackUser?.id);

    if (!user) return null;

    return (
        <div className="relative min-h-[40vh] w-full overflow-hidden rounded-3xl bg-zinc-900">
            {business.bannerImages[0] && <Image src={business.bannerImages[0]} alt={business.name} fill className="object-cover object-center brightness-50" priority />}
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center p-6 text-zinc-50 md:p-16">
                <div className="container mx-auto">
                    <Badge className="mb-2 border-none bg-white/20 backdrop-blur-md hover:bg-white/30">Official Storefront</Badge>
                    <h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">{business.name}</h1>

                    <div className="mt-4 flex flex-col flex-wrap gap-2 sm:flex-row sm:items-center sm:gap-6">
                        <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 backdrop-blur-md sm:px-4">
                            <span className="text-sm font-bold text-yellow-400">{business.rating?.toFixed(1)}</span>
                            <RatingStars rating={business.rating ?? 0} />
                            <span className="hidden text-xs opacity-70 sm:inline">({business.reviewCount} Reviews)</span>
                        </div>
                        <span className="flex items-center gap-2 text-sm font-medium sm:text-base">
                            <MapPin className="size-4 text-red-500" /> {business.location}
                        </span>
                        <Link className="flex items-center gap-2 text-sm font-medium sm:text-base" href={`tel:${business.phone}`}>
                            <Phone className="size-4 text-emerald-500" /> {business.phone}
                        </Link>
                    </div>
                </div>
            </div>

            {user.role === "BUSINESS" && business.status !== "Closed" && (
                <div className="absolute top-6 right-6">
                    <Link href={`/business/my-businesses/${business.id}/settings`}>
                        <Button variant={`secondary`} className="cursor-pointer rounded-full border-none bg-white/20 text-white backdrop-blur-md hover:bg-white/40">
                            <Settings className="size-4" />
                            Business Settings
                        </Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
