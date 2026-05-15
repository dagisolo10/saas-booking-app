"use client";
import { getUser } from "@/lib/config/auth";
import { stackClientApp } from "@/stack/client";
import { Role, User } from "@prisma/client";
import { UserButton } from "@stackframe/stack";
import { CreditCard, HelpCircle, Settings, User as UserIcon } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";

type RouteMap = Record<Role | "VISITOR", Record<string, string>[]>;

const ROUTE_MAP: RouteMap = {
    ADMIN: [{ label: "Admin Console", path: "/admin/dashboard" }],
    BUSINESS: [{ label: "My Businesses", path: "/business/my-businesses" }],
    CUSTOMER: [
        { label: "My Bookings", path: "/customer/bookings" },
        { label: "Find Services", path: "/customer/services" },
        { label: "Browse Businesses", path: "/customer/businesses" },
    ],
    VISITOR: [
        { label: "About", path: "/about" },
        { label: "Support", path: "/support" },
    ],
};

export default function Navbar() {
    const { setTheme, resolvedTheme } = useTheme();
    const [user, setUser] = useState<User | null>(null);

    const pathname = usePathname();
    const hidden = ["/sign-in", "/sign-up", "/verify-email", "/onboard"];
    const isHidden = hidden.includes(pathname);

    const routes = ROUTE_MAP[user && user.role ? user.role : "VISITOR"];

    useEffect(() => {
        async function fetchUser() {
            const stackUser = await stackClientApp.getUser();

            if (!stackUser) return;

            const user = await getUser(stackUser.id);
            setUser(user);
        }
        fetchUser();
    }, []);

    if (isHidden) return null;

    return (
        <header className="sticky top-0 z-50 border-b px-8 backdrop-blur-md">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between">
                <Link className="text-xl font-extrabold tracking-tight transition-opacity hover:opacity-80 md:text-2xl" href="/">
                    Bookly.
                </Link>

                <div className="hidden items-center gap-2 font-medium sm:flex">
                    {routes.map((route) => (
                        <Button key={route.path} asChild className={pathname === route.path ? "bg-foreground text-background hover:bg-zinc-800 dark:hover:bg-zinc-300" : "bg-transparent text-zinc-600 hover:bg-zinc-100"}>
                            <Link href={route.path}>{route.label}</Link>
                        </Button>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <UserButton
                        colorModeToggle={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                        extraItems={[
                            { icon: <UserIcon className="text-muted-foreground size-4" />, text: "Profile", onClick: () => {} },
                            { icon: <Settings className="text-muted-foreground size-4" />, text: "Settings", onClick: () => {} },
                            { icon: <CreditCard className="text-muted-foreground size-4" />, text: "Billing", onClick: () => {} },
                            { icon: <HelpCircle className="text-muted-foreground size-4" />, text: "Help Center", onClick: () => {} },
                        ]}
                    />
                </div>
            </nav>
        </header>
    );
}
