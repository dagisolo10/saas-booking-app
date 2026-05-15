import { stackServerApp } from "./stack/server";

import prisma from "@/lib/config/prisma";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
    const user = await stackServerApp.getUser();
    const path = request.nextUrl.pathname;

    const publicRoutes = ["/", "/about", "/support", "/auth/callback"];
    const visitorRoutes = ["/", "/sign-in", "/sign-up", "/verify-email"];

    const isOnboard = path === "/onboard";
    const isPublic = publicRoutes.includes(path);
    const isVisitor = visitorRoutes.includes(path);

    if (!user) {
        if (isPublic || isVisitor) return NextResponse.next();
        return NextResponse.redirect(new URL("/sign-in", request.url));
    }

    const dbUser = await prisma.user.findUnique({ where: { id: user.id }, select: { role: true } });

    if (!dbUser || !dbUser.role) {
        if (isOnboard) return NextResponse.next();
        return NextResponse.redirect(new URL("/onboard", request.url));
    }

    const role = dbUser?.role;

    if (isVisitor && role) {
        const redirectTo = role === "Customer" ? "/customer" : role === "Business" ? "/business" : "/admin/dashboard";

        if (path !== redirectTo) {
            return NextResponse.redirect(new URL(redirectTo, request.url));
        }
        return NextResponse.next();
    }

    const isAdmin = path.startsWith("/admin");
    const isCustomer = path.startsWith("/customer");
    const isBusiness = path.startsWith("/business");

    if (role === "Customer" && (isBusiness || isAdmin)) {
        return NextResponse.redirect(new URL("/customer", request.url));
    }

    if (role === "Business" && (isCustomer || isAdmin)) {
        return NextResponse.redirect(new URL("/business", request.url));
    }

    if (role === "Admin" && (isCustomer || isBusiness)) {
        return NextResponse.redirect(new URL("/admin/dashboard", request.url));
    }

    return NextResponse.next();
}
export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|auth/callback|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};

export async function proxy(request: NextRequest) {
    return await updateSession(request);
}
