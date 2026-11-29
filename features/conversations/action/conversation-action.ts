"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/features/auth/action/require-user";
import { revalidatePath } from "next/cache";

export type ConversationAction = {
    id: string;
    title?: string;
    isPinned?: boolean;
    isArchived?: boolean;
    lastMessageAt?: Date | null;
    createdAt?: Date;
    updatedAt?: Date;
};

export async function listConversations(): Promise<ConversationAction[]> {
    const user = await requireUser();

    return prisma.conversation.findMany({
        where: {
            userId: user.id,
            isArchived: false,
        },
        orderBy: [
            { isPinned: "desc" },
            { lastMessageAt: "desc" },
        ],
    });
}

export async function createConversation(title?: string): Promise<ConversationAction> {
    const user = await requireUser();

    const conversation = await prisma.conversation.create({
        data: {
            userId: user.id,
            title: title || "New Chat",
        },
    });

    revalidatePath("/conversations");
    return conversation;
}

export async function updateConversation(
    conversationId: string,
    data: Partial<Pick<ConversationAction, "title" | "isPinned" | "isArchived">>
): Promise<ConversationAction> {
    const user = await requireUser();
    await assertOwnsConversation(user.id, conversationId);

    const updated = await prisma.conversation.update({
        where: {
            id: conversationId,
        },
        data,
    });

    revalidatePath("/conversations");
    revalidatePath(`/c/${conversationId}`);
    return updated;
}

export async function deleteConversation(conversationId: string): Promise<{ success: boolean }> {
    const user = await requireUser();
    await assertOwnsConversation(user.id, conversationId);

    await prisma.conversation.delete({
        where: {
            id: conversationId,
        },
    });

    revalidatePath("/conversations");
    return { success: true };
}

async function assertOwnsConversation(userId: string, conversationId: string) {
    const conversation = await prisma.conversation.findFirst({
        where: {
            id: conversationId,
            userId: userId,
        },
    });

    if (!conversation) {
        throw new Error("Conversation not found");
    }

    return conversation;
}

export async function getConversation(conversationId: string): Promise<ConversationAction | null> {
    const user = await requireUser();

    return assertOwnsConversation(user.id, conversationId);
}
