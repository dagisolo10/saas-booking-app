import UpdateBusinessForm from "@/components/business/business-settings";
import { getMyBusinessById } from "@/server/business/get-my-business";
import { notFound } from "next/navigation";

export default async function SettingsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const business = await getMyBusinessById(id);

    if (!business || "error" in business) return notFound();

    return <UpdateBusinessForm initialData={business} />;
}
