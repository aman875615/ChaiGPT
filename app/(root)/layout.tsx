import { onBoard } from "@/features/auth/action/onboard";
import { auth } from "@clerk/nextjs/server";
import React from "react";

const RootGrouplayout = async ({ children, }: {
    children: React.ReactNode;
}) => {
    const { userId, redirectToSignIn } = await auth();
    if (!userId) return redirectToSignIn();

    await onBoard();

    return (
        <div>
            {children}
        </div>
    )
}
export default RootGrouplayout;