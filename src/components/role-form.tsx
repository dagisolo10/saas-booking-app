"use client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useRouter } from "next/navigation";
import { SyntheticEvent, useState } from "react";
import { toast } from "sonner";
import updateRole from "../server/onboard/update-role";

type UserRole = "CUSTOMER" | "ADMIN" | "BUSINESS";

export default function RoleForm() {
    const [role, setRole] = useState<UserRole>("CUSTOMER");
    const router = useRouter();

    async function handleRoleChoice(e: SyntheticEvent) {
        e.preventDefault();

        toast.promise(updateRole(role), {
            loading: "Loading...",
            success: () => {
                if (role === "BUSINESS") router.push("/business");
                else if (role === "CUSTOMER") router.push("/customer");
                else router.push("/admin/dashboard");

                return "Welcome to Bookly!";
            },
            error: "Failed to choose role. Try again!",
        });
    }

    return (
        <form className="space-y-4" onSubmit={handleRoleChoice}>
            <RadioGroup onValueChange={(value) => setRole(value as UserRole)} defaultValue="CUSTOMER" className="w-fit">
                <div className="flex items-center gap-3">
                    <RadioGroupItem value="CUSTOMER" id="customer" />
                    <Label htmlFor="customer">I’m a Customer</Label>
                </div>
                <div className="flex items-center gap-3">
                    <RadioGroupItem value="BUSINESS" id="owner" />
                    <Label htmlFor="owner">I’m a Business Owner</Label>
                </div>
            </RadioGroup>
            <Button>Continue</Button>
        </form>
    );
}
