"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/features/auth/action/require-user";
import { prisma } from "@/lib/prisma";
import { MessageRole } from "@prisma/client";

export type MessageItem = {
    id: string;
    conversationId: string;
    content: string;
    role: MessageRole;
    status: "PENDING" | "COMPLETE" | "ERROR";
    createdAt: Date;
    completedAt?: Date | null;
};

async function assertOwnsConversation(conversationId: string, userId: string) {
    const conversation = await prisma.conversation.findFirst({
        where: {
            id: conversationId,
            userId,
        },
    });
    if (!conversation) {
        throw new Error("Conversation not found");
    }
    return conversation;
}

export async function listMessages(conversationId: string): Promise<MessageItem[]> {
    const user = await requireUser();
    await assertOwnsConversation(conversationId, user.id);

    return prisma.message.findMany({
        where: {
            conversationId,
        },
        orderBy: {
            createdAt: "asc",
        },
        select: {
            id: true,
            conversationId: true,
            content: true,
            role: true,
            status: true,
            createdAt: true,
            completedAt: true,
        },
    });
}

export async function createMessage(conversationId: string, content: string): Promise<MessageItem> {
    const user = await requireUser();
    const conversation = await assertOwnsConversation(conversationId, user.id);

    const trimmed = content.trim();
    if (!trimmed) {
        throw new Error("Message cannot be empty");
    }

    const message = await prisma.message.create({
        data: {
            conversationId,
            content: trimmed,
            role: MessageRole.USER,
            status: "COMPLETE",
        },
        select: {
            id: true,
            conversationId: true,
            content: true,
            role: true,
            status: true,
            createdAt: true,
            completedAt: true,
        },
    });

    const shouldRename = conversation.title === "New Chat" || conversation.title.trim() === "";

    await prisma.conversation.update({
        where: {
            id: conversationId,
        },
        data: {
            title: shouldRename ? message.content.slice(0, 50) : conversation.title,
            lastMessageAt: new Date(),
        },
    });

    revalidatePath(`/chat/${conversationId}`);
    return message;
}

export async function updateMessage(messageId: string, update: Partial<Pick<MessageItem, "content">>): Promise<MessageItem> {
    const user = await requireUser();

    const trimmed = update.content?.trim();
    if (!trimmed) {
        throw new Error("Message cannot be empty");
    }

    const existing = await prisma.message.findUnique({
        where: {
            id: messageId,
        },
        include: {
            conversation: true,
        },
    });

    if (!existing || existing.conversation.userId !== user.id) {
        throw new Error("Message not found");
    }

    const message = await prisma.message.update({
        where: {
            id: messageId,
        },
        data: {
            content: trimmed,
        },
        select: {
            id: true,
            conversationId: true,
            content: true,
            role: true,
            status: true,
            createdAt: true,
            completedAt: true,
        },
    });

    revalidatePath(`/chat/${existing.conversationId}`);
    return message;
}

export async function deleteMessage(messageId: string): Promise<{ id: string; conversationId: string }> {
    const user = await requireUser();
    const existing = await prisma.message.findUnique({
        where: {
            id: messageId,
        },
        include: {
            conversation: true,
        },
    });

    if (!existing || existing.conversation.userId !== user.id) {
        throw new Error("Message not found");
    }

    await prisma.message.delete({
        where: {
            id: messageId,
        },
    });

    revalidatePath(`/chat/${existing.conversationId}`);
    return { id: messageId, conversationId: existing.conversationId };
}
