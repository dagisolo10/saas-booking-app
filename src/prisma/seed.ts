import prisma from "@/lib/config/prisma";

async function main() {
    const bizId1 = "369e6387-f4fa-4aba-b449-88c9717b9df3";
    const bizId2 = "8e41d09c-512c-40d6-9429-5c0a61e601f8";

    console.log("🌱 Seeding 10 services for each business...");

    const services = [
        // --- 10 Services for Elite Grooming (bizId1) ---
        { name: "Executive Haircut", duration: 45, price: 35.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70" },
        { name: "Beard Sculpting", duration: 30, price: 20.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1621605815841-aa33c56318d1" },
        { name: "Luxury Hot Shave", duration: 45, price: 45.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1" },
        { name: "Scalp Treatment", duration: 20, price: 30.0, businessId: bizId1, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1" },
        { name: "Full Color & Highlight", duration: 120, price: 85.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1560869713-7d0a29430803" },
        { name: "Junior Haircut", duration: 30, price: 20.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1" },
        { name: "Neck Clean Up", duration: 15, price: 10.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1593702295674-26c7f381d4b4" },
        { name: "Facial Grooming Mask", duration: 25, price: 25.0, businessId: bizId1, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1512290923902-8a9f81dc2069" },
        { name: "The Works (Cut + Shave)", duration: 90, price: 75.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1622286332618-f28020ee51c8" },
        { name: "Nose & Ear Waxing", duration: 15, price: 15.0, businessId: bizId1, category: "Grooming", thumbnail: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" },

        // --- 10 Services for Serenity Spa (bizId2) ---
        { name: "Deep Tissue Release", duration: 60, price: 95.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874" },
        { name: "Signature Swedish", duration: 60, price: 85.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2" },
        { name: "Hot Stone Therapy", duration: 75, price: 110.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1519415510271-433ad6102628" },
        { name: "Hydrating Facial", duration: 45, price: 65.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881" },
        { name: "Prenatal Massage", duration: 60, price: 90.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1" },
        { name: "Organic Body Wrap", duration: 90, price: 120.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874" },
        { name: "Couple's Retreat", duration: 60, price: 180.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2" },
        { name: "Detox Mud Bath", duration: 45, price: 75.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1515377905703-c4788e51af15" },
        { name: "Zen Head Spa", duration: 30, price: 50.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1" },
        { name: "Ultimate Foot Spa", duration: 40, price: 55.0, businessId: bizId2, category: "Wellness", thumbnail: "https://images.unsplash.com/photo-1519415510271-433ad6102628" },
    ];

    await prisma.service.createMany({data: services,skipDuplicates: true,
    });
    console.log("✅ Successfully seeded 20 services.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => 
        await prisma.$disconnect()
    );
