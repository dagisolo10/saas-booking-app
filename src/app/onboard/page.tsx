import RoleForm from "@/components/role-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import prisma from "@/lib/config/prisma";
import { stackServerApp } from "@/stack/server";
import { redirect } from "next/navigation";

export default async function Onboard() {
    const user = await stackServerApp.getUser();

    if (!user) return redirect("/sign-in");

    const dbUser = await prisma.user.upsert({
        where: { id: user.id },
        update: {},
        create: {
            id: user.id,
            name: user.displayName,
            email: user.primaryEmail ?? "",
        },
    });

    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-2">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Welcome, {dbUser.name}!</CardTitle>
                    <CardDescription>Before we get started, tell us how you’ll be using the app.</CardDescription>
                    <CardDescription>Choose your role below — this helps us set up your experience properly.</CardDescription>
                </CardHeader>

                <CardContent>
                    <RoleForm />
                </CardContent>

                <CardFooter>
                    <CardDescription>You can always change this later from your profile settings.</CardDescription>
                </CardFooter>
            </Card>
        </main>
    );
}
