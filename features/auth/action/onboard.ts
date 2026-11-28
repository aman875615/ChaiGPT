"use server";

import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function onBoard() {
    const clerkUser = await currentUser();
    if (!clerkUser) {
        throw new Error("User not found");
    }

    const email = clerkUser.emailAddresses[0]?.emailAddress;
    if (!email) {
        throw new Error("User email not found");
    }

    return prisma.user.upsert({
        where: {
            clerkId: clerkUser.id,
        },
        update: {
            email,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName,
            imageUrl: clerkUser.imageUrl,
        },
        create: {
            clerkId: clerkUser.id,
            email,
            firstName: clerkUser.firstName,
            lastName: clerkUser.lastName,
            imageUrl: clerkUser.imageUrl,
        },
    });
}