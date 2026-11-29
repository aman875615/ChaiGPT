export const queryKeys = {
    conversations: {
        all: ["conversations"] as const,
        detail: (id: string) => ["conversations", id] as const,
        messages: {
            byConversation: (conversationId: string) => ["conversations", conversationId, "messages"] as const,
        },
    },
    search: {
        all: ["search"] as const,
        query: (q: string) => ["search", q] as const,
    },
};
