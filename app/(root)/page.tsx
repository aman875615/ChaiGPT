import { redirect } from "next/navigation";
import { startNewChat } from "@/features/home/actions/start-new-chat";
import { auth } from "@clerk/nextjs/server";

export default async function HomePage() {
  const { userId, redirectToSignIn } = await auth();
  if (!userId) {
    return redirectToSignIn();
  }

  const conversationId = await startNewChat();
  redirect(`/c/${conversationId}`);
}
