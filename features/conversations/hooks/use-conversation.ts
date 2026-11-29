"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
    createConversation,
    deleteConversation,
    listConversations,
    updateConversation,
    type ConversationAction,
} from "@/features/conversations/action/conversation-action";
import { queryKeys } from "../utils/query-key";

export function useConversations() {
    return useQuery({
        queryKey: queryKeys.conversations.all,
        queryFn: () => listConversations(),
        placeholderData: [],
    });
}

export function useCreateConversation() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: (title?: string) => createConversation(title),
        onSuccess: (conversation) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all });
            toast.success("Conversation created");
            router.push(`/c/${conversation.id}`);
        },
        onError: () => {
            toast.error("Failed to create conversation");
        },
    });
}

type UpdateConversationParams = {
    id: string;
    data?: Partial<Pick<ConversationAction, "title" | "isPinned" | "isArchived">>;
    title?: string;
    isPinned?: boolean;
    isArchived?: boolean;
};

export function useUpdateConversation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data, ...rest }: UpdateConversationParams) => {
            const updatePayload = data ?? rest;
            return updateConversation(id, updatePayload);
        },
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all });
            toast.success("Conversation updated");
        },
        onError: () => {
            toast.error("Failed to update conversation");
        },
    });
}

export function useDeleteConversation() {
    const queryClient = useQueryClient();
    const router = useRouter();
    const params = useParams();
    const activeId = params?.id as string | undefined;

    return useMutation({
        mutationFn: (id: string) => deleteConversation(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: queryKeys.conversations.all });
            if (activeId === id) {
                router.push("/");
            }
            toast.success("Conversation deleted");
        },
        onError: () => {
            toast.error("Failed to delete conversation");
        },
    });
}
