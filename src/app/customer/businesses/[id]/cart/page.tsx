import ServiceListWithSelected from "@/components/customer/services-list";
import { Service } from "@/lib/types";
import { getBusinessById } from "@/server/customer/get-business";
import { notFound } from "next/navigation";

export default async function BusinessServiceCart({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    if (!id) return notFound();

    const business = await getBusinessById(id);

    if (!business || "error" in business) return notFound();

    const services = business.services as Service[];

    return <ServiceListWithSelected services={services} business={business} />;
}
