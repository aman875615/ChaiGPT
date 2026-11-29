"use client";

import { isTextUIPart, type UIMessage } from "ai";
import type { ChatStatus } from "ai";

import {
    Conversation,
    ConversationContent,
    ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
    Message,
    MessageContent,
    MessageResponse,
} from "@/components/ai-elements/message";
import { Loader } from "@/components/ai-elements/loader";

/** Extracts plain text from a `UIMessage` by joining all text parts. */
function getMessageText(message: UIMessage) {
    return message.parts
        .filter(isTextUIPart)
        .map((part) => part.text)
        .join("");
}

type ChatMessagesProps = {
    messages: UIMessage[];
    status: ChatStatus;
};

/**
 * Renders the conversation message list with markdown responses and a loading indicator.
 */
export function ChatMessages({ messages, status }: ChatMessagesProps) {
    const isWaiting =
        status === "submitted" && messages.at(-1)?.role === "user";

    return (
        <Conversation className="relative flex-1 min-h-0 h-full w-full">
            <ConversationContent className="mx-auto w-full max-w-3xl py-6 px-4 md:px-6">
                {messages.map((message) => (
                    <Message key={message.id} from={message.role}>
                        <MessageContent>
                            <MessageResponse>{getMessageText(message)}</MessageResponse>
                        </MessageContent>
                    </Message>
                ))}

                {isWaiting ? (
                    <Message from="assistant">
                        <MessageContent>
                            <Loader />
                        </MessageContent>
                    </Message>
                ) : null}
            </ConversationContent>
            <ConversationScrollButton />
        </Conversation>
    );
}