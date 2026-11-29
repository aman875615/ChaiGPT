"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { queryKeys } from "@/features/conversations/utils/query-key";
import {
    createMessage,
    listMessages,
    updateMessage,
    deleteMessage,
    type MessageItem,
} from "../actions/messages-action";

// Create message hook
export function useCreateMessage(conversationId: string | null | undefined) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (content: string) => {
            if (!conversationId) {
                throw new Error("Conversation ID is required");
            }
            return createMessage(conversationId, content);
        },
        onSuccess: () => {
            if (conversationId) {
                queryClient.invalidateQueries({
                    queryKey: queryKeys.conversations.messages.byConversation(conversationId),
                });
            }
            queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all });
            toast.success("Message created successfully");
        },
        onError: () => {
            toast.error("Failed to create message");
        },
    });
}

// List messages hook
export const useListMessages = (conversationId: string | null | undefined) => {
    return useQuery<MessageItem[]>({
        queryKey: queryKeys.conversations.messages.byConversation(conversationId || ""),
        queryFn: () => {
            if (!conversationId) return [];
            return listMessages(conversationId);
        },
        enabled: Boolean(conversationId),
        staleTime: 5 * 60 * 1000,
    });
};

// Update message hook
export const useUpdateMessage = (conversationId?: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ messageId, content }: { messageId: string; content: string }) =>
            updateMessage(messageId, { content }),
        onSuccess: () => {
            if (conversationId) {
                queryClient.invalidateQueries({
                    queryKey: queryKeys.conversations.messages.byConversation(conversationId),
                });
            }
            toast.success("Message updated successfully");
        },
        onError: () => {
            toast.error("Failed to update message");
        },
    });
};

// Delete message hook
export const useDeleteMessage = (conversationId?: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (messageId: string) => deleteMessage(messageId),
        onSuccess: () => {
            if (conversationId) {
                queryClient.invalidateQueries({
                    queryKey: queryKeys.conversations.messages.byConversation(conversationId),
                });
            }
            toast.success("Message deleted successfully");
        },
        onError: () => {
            toast.error("Failed to delete message");
        },
    });
};
