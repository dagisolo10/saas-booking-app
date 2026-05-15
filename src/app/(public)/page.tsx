import { stackServerApp } from "@/stack/server";

export default async function Page() {
    const user = await stackServerApp.getUser();

    if (!user)
        return (
            <div className="flex h-screen items-center justify-center">
                <h1>Not logged in</h1>
            </div>
        );

    return (
        <div className="flex h-screen items-center justify-center">
            <h1>Get started</h1>
            <h2>{user.primaryEmail}</h2>
        </div>
    );
}
