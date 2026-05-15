import "server-only";

import { stackClientApp } from "./client";

import { StackServerApp } from "@stackframe/stack";

export const stackServerApp = new StackServerApp({
    inheritsFrom: stackClientApp,
    urls: {
        afterSignIn: "/onboard",
        afterSignUp: "/onboard",
        afterSignOut: "/",
    },
});
