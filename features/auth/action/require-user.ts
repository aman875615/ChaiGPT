"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";

export async function requireUser() {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized request");
    }

    const user = await prisma.user.findUnique({
        where: {
            clerkId: userId,
        },
    });

    if (!user) {
        throw new Error("User not found in database");
    }

    return user;
}
